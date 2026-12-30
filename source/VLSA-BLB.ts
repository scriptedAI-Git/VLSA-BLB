
import { settings } from "./02_submodules/config/index.js";

async function main(): Promise<void> {
  console.log("--------------------------------");
  console.log("       SIGNAL BOT START");
  console.log("--------------------------------");

  console.log("Account:", settings.signal.account);
  console.log("Bot:", settings.bot.name);
  console.log("Auto Reply:", settings.bot.autoReply);
  console.log("OCR:", settings.ocr.enabled);

  console.log("--------------------------------");
  console.log("System erfolgreich initialisiert");
}

main().catch((error: unknown) => {
  console.error("Startfehler:", error);
  process.exitCode = 1;
});