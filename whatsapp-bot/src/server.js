"use strict";

require("dotenv").config();

const { loadConfig, validateConfig } = require("./config");
const { WhatsAppClient } = require("./whatsapp");
const { AiService } = require("./ai");
const { BotStorage } = require("./storage");
const { createApp } = require("./app");

const config = loadConfig();
const warnings = validateConfig(config);
for (const warning of warnings) {
  console.warn(`[Config Warning] ${warning}`);
}

const whatsapp = new WhatsAppClient({
  accessToken: config.accessToken,
  apiVersion: config.apiVersion,
});

const ai = new AiService({
  provider: config.aiProvider,
  apiKey: config.aiApiKey,
  model: config.aiModel,
  baseUrl: config.aiBaseUrl,
  knowledgeBase: config.knowledgeBase,
});

const storage = new BotStorage(config.dbPath);

const { app } = createApp({ config, whatsapp, ai, storage });

app.listen(config.port, () => {
  console.log(`WhatsApp AI Bot listening on port ${config.port}`);
});
