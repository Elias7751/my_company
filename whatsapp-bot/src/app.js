"use strict";

const crypto = require("crypto");
const express = require("express");

const WELCOME_GREETINGS = new Set([
  "السلام عليكم",
  "مرحبا",
  "اهلا",
  "أهلا",
  "هلا",
  "hi",
  "hello",
  "hey",
  "start",
  "menu",
  "القائمة",
  "القائمه",
]);

const RESUME_BOT_COMMANDS = new Set([
  "عودة للبوت",
  "عوده للبوت",
  "تفعيل البوت",
  "bot",
]);

const INTERACTIVE_PROMPTS = Object.freeze({
  service_web: "أرغب في الاستفسار عن تطوير موقع أو تطبيق ويب",
  service_ai: "أرغب في الاستفسار عن إنشاء وكيل ذكاء اصطناعي (AI Agent)",
});

const WELCOME_BUTTONS = Object.freeze([
  { id: "service_web", title: "تطوير موقع ويب" },
  { id: "service_ai", title: "إنشاء وكيل AI" },
  { id: "human_handoff", title: "التحدث مع مختص" },
]);

const WELCOME_TEXT =
  "أهلاً بك في aptdev.cc 👋\nنحن متخصصون في تطوير مواقع الويب وإنشاء وكلاء الذكاء الاصطناعي.\nاختر الخدمة التي تهمك أو اكتب استفسارك مباشرة:";

const HANDOFF_CONFIRM_TEXT =
  "تم تحويل محادثتك إلى فريق aptdev.cc وسيتواصل معك أحد المختصين قريباً.\n(إذا أردت العودة للمساعد الذكي في أي وقت اكتب: عودة للبوت)";

function createSignatureVerifier(appSecret) {
  return function verifySignature(req, _res, buf) {
    if (!appSecret || appSecret.startsWith("ADD_")) {
      return;
    }

    const signatureHeader = req.headers["x-hub-signature-256"];
    if (!signatureHeader || typeof signatureHeader !== "string") {
      const err = new Error("Missing x-hub-signature-256 header");
      err.status = 401;
      throw err;
    }

    const [scheme, providedHex] = signatureHeader.split("=");
    if (scheme !== "sha256" || !providedHex) {
      const err = new Error("Invalid signature format");
      err.status = 401;
      throw err;
    }

    const expectedHex = crypto
      .createHmac("sha256", appSecret)
      .update(buf)
      .digest("hex");

    const providedBuf = Buffer.from(providedHex, "hex");
    const expectedBuf = Buffer.from(expectedHex, "hex");

    if (
      providedBuf.length !== expectedBuf.length ||
      !crypto.timingSafeEqual(providedBuf, expectedBuf)
    ) {
      const err = new Error("Invalid webhook signature");
      err.status = 401;
      throw err;
    }
  };
}

function extractIncomingMessages(payload) {
  if (payload?.object !== "whatsapp_business_account" || !Array.isArray(payload.entry)) {
    return [];
  }

  const items = [];
  for (const entry of payload.entry) {
    if (!Array.isArray(entry.changes)) continue;

    for (const change of entry.changes) {
      const value = change?.value;
      const phoneNumberId = value?.metadata?.phone_number_id;
      if (!phoneNumberId || !Array.isArray(value.messages)) continue;

      for (const message of value.messages) {
        items.push({ phoneNumberId, message });
      }
    }
  }

  return items;
}

function normalizeMessage(message) {
  if (message.type === "text" && message.text?.body?.trim()) {
    return { kind: "text", text: message.text.body.trim() };
  }

  if (message.type === "interactive") {
    const reply = message.interactive?.button_reply || message.interactive?.list_reply;
    if (reply?.id) {
      return {
        kind: "interactive",
        buttonId: String(reply.id),
        buttonTitle: String(reply.title || reply.id),
      };
    }
  }

  if (message.type === "audio" && message.audio?.id) {
    return { kind: "audio", mediaId: message.audio.id };
  }

  if (message.type === "image" && message.image?.id) {
    return {
      kind: "image",
      mediaId: message.image.id,
      caption: message.image.caption?.trim() || "",
    };
  }

  return { kind: "unsupported" };
}

function createLeadNotifier({ config, whatsapp, fetchImpl = fetch, logger = console }) {
  return async function notifyLead(phoneNumberId, lead) {
    if (config.adminWhatsappNumber) {
      const lines = [
        "طلب عميل جديد (aptdev.cc):",
        `• رقم العميل: ${lead.userId}`,
        lead.clientName ? `• الاسم: ${lead.clientName}` : null,
        lead.serviceType ? `• الخدمة: ${lead.serviceType}` : null,
        `• الملخص: ${lead.projectSummary}`,
        lead.contactInfo ? `• التواصل: ${lead.contactInfo}` : null,
      ].filter(Boolean);

      await whatsapp
        .sendTextMessage(phoneNumberId, config.adminWhatsappNumber, lines.join("\n"))
        .catch((err) => logger.warn?.("Admin WhatsApp notification failed:", err.message));
    }

    if (config.leadWebhookUrl) {
      await fetchImpl(config.leadWebhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
      }).catch((err) => logger.warn?.("Lead webhook notification failed:", err.message));
    }
  };
}

function createMessageProcessor({
  config,
  whatsapp,
  ai,
  memory,
  storage = memory,
  fetchImpl = fetch,
  logger = console,
}) {
  const seenMessageIds = new Set();
  const pendingBatches = new Map();
  const notifyLead = createLeadNotifier({ config, whatsapp, fetchImpl, logger });

  function rememberMessageId(messageId) {
    if (!messageId) return false;
    if (seenMessageIds.has(messageId)) return true;

    seenMessageIds.add(messageId);
    if (seenMessageIds.size > 1000) {
      const oldest = seenMessageIds.values().next().value;
      seenMessageIds.delete(oldest);
    }
    return false;
  }

  async function processBatch(phoneNumberId, userId, rawMessages) {
    try {
      const normalizedList = rawMessages.map(normalizeMessage);

      // Handle resume command immediately if customer was in human handoff mode
      const lastText = [...normalizedList].reverse().find((m) => m.kind === "text")?.text;
      if (lastText && RESUME_BOT_COMMANDS.has(lastText.toLowerCase())) {
        storage.clearHandoff?.(userId);
        if (typeof whatsapp.sendInteractiveButtons === "function") {
          await whatsapp.sendInteractiveButtons(phoneNumberId, userId, WELCOME_TEXT, WELCOME_BUTTONS);
        } else {
          await whatsapp.sendTextMessage(phoneNumberId, userId, WELCOME_TEXT);
        }
        return;
      }

      if (storage.isHandedOff?.(userId)) {
        logger.log?.(`[Handoff Paused] skipping auto-reply for ${userId}`);
        return;
      }

      // Handle explicit human handoff button
      const handoffClick = normalizedList.find(
        (m) => m.kind === "interactive" && m.buttonId === "human_handoff"
      );
      if (handoffClick) {
        const pauseMs = (config.handoffPauseMinutes || 60) * 60 * 1000;
        storage.setHandoff?.(userId, pauseMs, "requested_human");
        await whatsapp.sendTextMessage(phoneNumberId, userId, HANDOFF_CONFIRM_TEXT);
        await notifyLead(phoneNumberId, {
          userId,
          serviceType: "human_handoff",
          projectSummary: "طلب العميل التحدث مباشرة مع مختص.",
        });
        return;
      }

      const history = storage.getHistory(userId, { maxTurns: config.maxHistoryTurns });

      // Send quick interactive welcome buttons on standalone greeting (only when client supports it)
      if (
        normalizedList.length === 1 &&
        normalizedList[0].kind === "text" &&
        typeof whatsapp.sendInteractiveButtons === "function"
      ) {
        const lower = normalizedList[0].text.toLowerCase();
        const isMenu = lower === "menu" || lower === "القائمة" || lower === "القائمه";
        if (WELCOME_GREETINGS.has(lower) && (history.length === 0 || isMenu)) {
          await whatsapp.sendInteractiveButtons(
            phoneNumberId,
            userId,
            WELCOME_TEXT,
            WELCOME_BUTTONS
          );
          storage.appendTurn(userId, normalizedList[0].text, WELCOME_TEXT);
          logger.log?.(`[Welcome Sent] to=${userId}`);
          return;
        }
      }

      const textParts = [];
      const mediaItems = [];
      let hadUnsupported = false;

      for (const item of normalizedList) {
        if (item.kind === "text") {
          textParts.push(item.text);
        } else if (item.kind === "interactive") {
          textParts.push(INTERACTIVE_PROMPTS[item.buttonId] || item.buttonTitle);
        } else if (item.kind === "audio" || item.kind === "image") {
          if (typeof whatsapp.downloadMedia !== "function") {
            hadUnsupported = true;
            continue;
          }
          try {
            const downloaded = await whatsapp.downloadMedia(item.mediaId);
            mediaItems.push(downloaded);
            if (item.kind === "audio") {
              textParts.push("استمع إلى الرسالة الصوتية المرفقة من العميل وأجب عليها بدقة.");
            } else if (item.caption) {
              textParts.push(item.caption);
            } else {
              textParts.push("افحص الصورة المرفقة من العميل وأجب بناءً عليها.");
            }
          } catch (mediaErr) {
            logger.warn?.("Failed to download WhatsApp media:", mediaErr.message);
            hadUnsupported = true;
          }
        } else {
          hadUnsupported = true;
        }
      }

      if (textParts.length === 0 && mediaItems.length === 0) {
        if (hadUnsupported) {
          await whatsapp.sendTextMessage(phoneNumberId, userId, config.nonTextReply);
        }
        return;
      }

      const combinedText = textParts.join("\n");
      const hasMedia = mediaItems.length > 0;
      const historyNote = hasMedia && textParts.length === 0 ? "[رسالة وسائط]" : combinedText;

      const onLeadCaptured =
        typeof storage.saveLead === "function"
          ? async (args) => {
              const saved = storage.saveLead({
                userId,
                clientName: args.client_name || "",
                serviceType: args.service_type || "other",
                projectSummary: args.project_summary || combinedText,
                contactInfo: args.contact_info || "",
              });
              logger.log?.(`[Lead Captured] id=${saved.id} user=${userId} service=${saved.serviceType}`);
              await notifyLead(phoneNumberId, saved);
              return saved;
            }
          : undefined;

      let replyText;
      try {
        replyText = await ai.generateReply(combinedText, history, {
          media: mediaItems,
          onLeadCaptured,
        });
      } catch (aiErr) {
        logger.error?.("AI generation failed:", aiErr.message);
        replyText = config.fallbackReply;
      }

      storage.appendTurn(userId, historyNote, replyText);
      await whatsapp.sendTextMessage(phoneNumberId, userId, replyText);
      logger.log?.(`[Reply Sent] to=${userId}`);
    } catch (err) {
      logger.error?.("Error processing incoming message:", err.message);
    }
  }

  return async function processIncomingMessage(phoneNumberId, message) {
    if (!message?.from || !message?.id) return;
    if (rememberMessageId(message.id)) return;

    logger.log?.(`[Incoming] from=${message.from} type=${message.type}`);

    whatsapp.markAsRead(phoneNumberId, message.id).catch((err) => {
      logger.warn?.("Failed to mark message as read:", err.message);
    });

    const debounceMs = Number(config.debounceMs) || 0;
    if (debounceMs <= 0) {
      await processBatch(phoneNumberId, message.from, [message]);
      return;
    }

    const batchKey = `${phoneNumberId}:${message.from}`;
    const existing = pendingBatches.get(batchKey);
    if (existing) {
      clearTimeout(existing.timer);
      existing.messages.push(message);
    } else {
      pendingBatches.set(batchKey, {
        phoneNumberId,
        userId: message.from,
        messages: [message],
        timer: null,
      });
    }

    const entry = pendingBatches.get(batchKey);
    entry.timer = setTimeout(() => {
      pendingBatches.delete(batchKey);
      processBatch(entry.phoneNumberId, entry.userId, entry.messages);
    }, debounceMs);
  };
}

function createApp({
  config,
  whatsapp,
  ai,
  memory,
  storage = memory,
  fetchImpl = fetch,
  logger = console,
}) {
  const app = express();
  const processIncomingMessage = createMessageProcessor({
    config,
    whatsapp,
    ai,
    memory,
    storage,
    fetchImpl,
    logger,
  });

  app.use(
    express.json({
      verify: createSignatureVerifier(config.appSecret),
    })
  );

  app.get("/", (_req, res) => {
    res.json({
      status: "ok",
      service: "Simple WhatsApp AI Bot",
      endpoints: ["GET /webhook", "POST /webhook", "GET /leads"],
    });
  });

  app.get("/leads", (req, res) => {
    if (!config.adminToken) {
      return res.status(404).json({ error: "Leads endpoint disabled (ADMIN_TOKEN not set)" });
    }

    const authHeader = req.headers.authorization || "";
    const bearer = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
    const token = bearer || req.query.token;

    if (token !== config.adminToken) {
      return res.sendStatus(401);
    }

    const leads = typeof storage.listLeads === "function" ? storage.listLeads(100) : [];
    return res.json({ leads });
  });

  app.get("/webhook", (req, res) => {
    const mode = req.query["hub.mode"];
    const token = req.query["hub.verify_token"];
    const challenge = req.query["hub.challenge"];

    if (mode === "subscribe" && token && token === config.verifyToken) {
      return res.status(200).send(challenge);
    }

    return res.sendStatus(403);
  });

  app.post("/webhook", (req, res) => {
    const incoming = extractIncomingMessages(req.body);
    logger.log?.(
      `[Webhook POST] object=${req.body?.object || "unknown"} messages=${incoming.length}`
    );
    res.status(200).send("EVENT_RECEIVED");

    for (const { phoneNumberId, message } of incoming) {
      processIncomingMessage(phoneNumberId, message);
    }
  });

  app.use((err, _req, res, _next) => {
    const status = err.status || 500;
    logger.error?.(`[Webhook Error] status=${status} message=${err.message}`);
    res.status(status).json({ error: err.message || "Internal Server Error" });
  });

  return { app, processIncomingMessage };
}

module.exports = {
  createApp,
  createMessageProcessor,
  createSignatureVerifier,
  extractIncomingMessages,
  normalizeMessage,
};
