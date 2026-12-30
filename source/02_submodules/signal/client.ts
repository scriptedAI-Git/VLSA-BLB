
import { spawn, type ChildProcessWithoutNullStreams } from "node:child_process";
import { createInterface } from "node:readline";
import { EventEmitter } from "node:events";

export interface RpcRequest {
  jsonrpc: "2.0";
  method: string;
  params?: Record<string, unknown>;
  id: string;
}

export interface RpcResponse<T = unknown> {
  jsonrpc: "2.0";
  id?: string;
  result?: T;
  error?: {
    code: number;
    message: string;
    data?: unknown;
  };
}

export interface SignalEnvelope {
  source?: string;
  sourceNumber?: string;
  sourceName?: string;
  timestamp?: number;
  dataMessage?: {
    message?: string;
    attachments?: unknown[];
    groupInfo?: unknown;
  };
  syncMessage?: unknown;
}

export interface SignalNotification {
  jsonrpc: "2.0";
  method: "receive";
  params: {
    envelope?: SignalEnvelope;
    [key: string]: unknown;
  };
}

export class SignalClient extends EventEmitter {
  private process?: ChildProcessWithoutNullStreams;
  private pending = new Map<string, {
    resolve: (value: unknown) => void;
    reject: (error: Error) => void;
    timer: ReturnType<typeof setTimeout>;
  }>();

  private requestId = 0;
  private started = false;

  constructor(
    private readonly account: string,
    private readonly command = "signal-cli"
  ) {
    super();
  }

  start(): void {
    if (this.started) return;

    this.process = spawn(
      this.command,
      ["-a", this.account, "jsonRpc"],
      { stdio: ["pipe", "pipe", "pipe"] }
    );

    this.started = true;

    const stdout = createInterface({
      input: this.process.stdout
    });

    stdout.on("line", (line) => {
      this.handleLine(line);
    });

    this.process.stderr.on("data", (chunk: Buffer) => {
      this.emit("log", chunk.toString());
    });

    this.process.on("error", (error) => {
      this.emit("clientError", error);
      this.rejectPending(error);
    });

    this.process.on("close", (code) => {
      this.started = false;

      const error = new Error(
        `signal-cli beendet (Exit-Code: ${code})`
      );

      this.rejectPending(error);
      this.emit("disconnected", code);
    });

    this.emit("connected");
  }

  private handleLine(line: string): void {
    let data: Record<string, unknown>;

    try {
      data = JSON.parse(line);
    } catch {
      this.emit("log", `Ungültige JSON-Ausgabe: ${line}`);
      return;
    }

    // Eingehende Signal-Nachricht
    if (data.method === "receive") {
      this.emit("message", data);
      return;
    }

    // RPC-Antwort
    if (data.id !== undefined) {
      const id = String(data.id);
      const pending = this.pending.get(id);

      if (!pending) return;

      clearTimeout(pending.timer);
      this.pending.delete(id);

      const response = data as unknown as RpcResponse;

      if (response.error) {
        pending.reject(
          new Error(response.error.message)
        );
      } else {
        pending.resolve(response.result);
      }
    }
  }

  async call<T = unknown>(
    method: string,
    params: Record<string, unknown> = {},
    timeoutMs = 30000
  ): Promise<T> {
    if (!this.process || !this.started) {
      throw new Error("Signal-Verbindung ist nicht gestartet");
    }

    const id = String(++this.requestId);

    const request: RpcRequest = {
      jsonrpc: "2.0",
      method,
      params,
      id
    };

    return new Promise<T>((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new Error(`RPC-Timeout: ${method}`));
      }, timeoutMs);

      this.pending.set(id, {
        resolve: resolve as (value: unknown) => void,
        reject,
        timer
      });

      try {
        this.process!.stdin.write(
          JSON.stringify(request) + "\n"
        );
      } catch (error) {
        clearTimeout(timer);
        this.pending.delete(id);
        reject(error);
      }
    });
  }

  private rejectPending(error: Error): void {
    for (const [id, request] of this.pending) {
      clearTimeout(request.timer);
      request.reject(error);
      this.pending.delete(id);
    }
  }

  async sendMessage(
    recipient: string,
    message: string
  ): Promise<unknown> {
    return this.call("send", {
      recipients: [recipient],
      message
    });
  }

  stop(): void {
    if (!this.process) return;

    this.process.kill("SIGTERM");
    this.process = undefined;
    this.started = false;
  }
}
