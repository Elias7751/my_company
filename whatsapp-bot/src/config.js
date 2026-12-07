"use strict";

const fs = require("fs");
const path = require("path");

function loadKnowledgeBase(knowledgePath) {
  try {
    if (fs.existsSync(knowledgePath)) {
      return fs.readFileSync(knowledgePath, "utf8").trim();
    }
  } catch (err) {
    console.warn("Could not read knowledge base file:", err.message);
  }
  return "";
}

function loadConfig(env = process.env) {
  const knowledgePath =
    env.KNOWLEDGE_FILE || path.join(__dirname, "..", "knowledge", "business-info.txt");
  const dbPath =
    env.DB_PATH || path.join(__dirname, "..", "data", "bot.sqlite");

  return Object.freeze({
    port: Number(env.PORT) || 8080,
    accessToken: (env.WHATSAPP_ACCESS_TOKEN || "").trim(),
    verifyToken: (env.WHATSAPP_VERIFY_TOKEN || "").trim(),
    appSecret: (env.WHATSAPP_APP_SECRET || "").trim(),
    apiVersion: (env.WHATSAPP_API_VERSION || "v22.0").trim(),
    aiProvider: (env.AI_PROVIDER || "gemini").trim().toLowerCase(),
    aiApiKey: (env.AI_API_KEY || "").trim(),
    aiModel: (env.AI_MODEL || "gemini-3.5-flash-lite").trim(),
    aiBaseUrl: (env.AI_BASE_URL || "https://api.openai.com/v1").trim().replace(/\/+$/, ""),
    fallbackReply:
      env.FALLBACK_REPLY ||
      "عذراً، واجهت مشكلة تقنية مؤقتة. سيتواصل معك فريق خدمة العملاء قريباً.",
    nonTextReply:
      env.NON_TEXT_REPLY ||
      "أهلاً بك! أستطيع حالياً الرد على الرسائل النصية والصوتية والصور، تفضل بإرسال استفسارك.",
    maxHistoryTurns: Math.max(1, Number(env.MAX_HISTORY_TURNS) || 10),
    debounceMs: env.DEBOUNCE_MS !== undefined ? Math.max(0, Number(env.DEBOUNCE_MS) || 0) : 2000,
    handoffPauseMinutes: Math.max(1, Number(env.HANDOFF_PAUSE_MINUTES) || 60),
    adminWhatsappNumber: (env.ADMIN_WHATSAPP_NUMBER || "").trim(),
    leadWebhookUrl: (env.LEAD_WEBHOOK_URL || "").trim(),
    adminToken: (env.ADMIN_TOKEN || "").trim(),
    dbPath,
    knowledgeBase: loadKnowledgeBase(knowledgePath),
  });
}

function validateConfig(config) {
  const warnings = [];
  if (!config.accessToken || config.accessToken.startsWith("ADD_")) {
    warnings.push("WHATSAPP_ACCESS_TOKEN is not configured");
  }
  if (!config.verifyToken || config.verifyToken.startsWith("ADD_")) {
    warnings.push("WHATSAPP_VERIFY_TOKEN is not configured");
  }
  if (!config.aiApiKey || config.aiApiKey.startsWith("ADD_")) {
    warnings.push("AI_API_KEY is not configured");
  }
  if (!config.appSecret || config.appSecret.startsWith("ADD_")) {
    warnings.push("WHATSAPP_APP_SECRET is not configured (webhook signature check skipped)");
  }
  return warnings;
}

module.exports = {
  loadConfig,
  validateConfig,
  loadKnowledgeBase,
};
