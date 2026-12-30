
import {
  SignalClient,
  type SignalNotification,
  type SignalEnvelope
} from "./client.js";

export interface IncomingMessage {
  sender: string;
  senderName?: string;
  text: string;
  timestamp?: number;
  attachments: unknown[];
  isGroup: boolean;
  envelope: SignalEnvelope;
}

export class SignalReceiver {
  constructor(
    private readonly client: SignalClient
  ) {}

  start(): void {
    this.client.on("message", (notification: SignalNotification) => {
      this.handleNotification(notification);
    });
  }

  private handleNotification(
    notification: SignalNotification
  ): void {
    const envelope = notification.params.envelope;

    if (!envelope) return;

    // Nur reguläre eingehende Nachrichten
    const data = envelope.dataMessage;

    if (!data) return;

    const sender =
      envelope.sourceNumber ?? envelope.source;

    if (!sender) return;

    const message: IncomingMessage = {
      sender,
      senderName: envelope.sourceName,
      text: data.message,
      timestamp: envelope.timestamp,
      attachments: data.attachments ?? [],
      isGroup: Boolean(data.groupInfo),
      envelope
    };

    this.client.emit("incomingMessage", message);
  }
}
