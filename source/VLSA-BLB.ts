
import { settings } from "./02_submodules/config/index.js";

import {
  SignalClient,
  SignalReceiver
} from "./02_submodules/signal/index.js";

async function main(): Promise<void> {

  console.log("Signal Bot wird gestartet...");

  const signal = new SignalClient(settings.signal.account);

  const receiver = new SignalReceiver(signal);

  signal.on("connected", () => {
    console.log("Signal-Prozess gestartet");
  });

  signal.on("log", (message: string) => {
    console.log("[Signal]", message.trim());
  });

  signal.on("clientError", (error: Error) => {
    console.error("[Signal Fehler]", error);
  });

  signal.on("disconnected", (code: number | null) => {
    console.error("Signal beendet:", code);
  });

  receiver.start();

  signal.on("incomingMessage", async (message) => {

    console.log("--------------------------------");
    console.log("Neue Signal-Nachricht");
    console.log("Absender:", message.sender);
    console.log("Name:", message.senderName ?? "Unbekannt");
    console.log("Text:", message.text);
    console.log("Anhänge:", message.attachments.length);
    console.log("--------------------------------");

    // Testantwort
    if (!message.isGroup && message.text.toLowerCase() === "ping") {
      await signal.sendMessage(
        message.sender,
        "Pong! Dein Raspberry Pi ist online."
      );
    }
  });

  signal.start();

  process.once("SIGINT", () => {
    signal.stop();
    process.exit(0);
  });

  process.once("SIGTERM", () => {
    signal.stop();
    process.exit(0);
  });
}

main().catch((error: unknown) => {
  console.error("Startfehler:", error);
  process.exitCode = 1;
});