import "dotenv/config";
import config from "../../config.json" with { type: "json" };

export const settings = {
  signal: {
    account: process.env.SIGNAL_ACCOUNT
      ?? config.signal.account
  },

  bot: config.bot,

  ocr: config.ocr,

  database: config.database,

  paths: config.paths
};