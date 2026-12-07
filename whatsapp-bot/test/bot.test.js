"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const http = require("node:http");

const { createApp, createMessageProcessor, extractIncomingMessages } = require("../src/app");
const { AiService } = require("../src/ai");
const { ConversationMemory } = require("../src/memory");
const { BotStorage } = require("../src/storage");
const { WhatsAppClient, splitLongMessage } = require("../src/whatsapp");

function startTestServer(app) {
  return new Promise((resolve) => {
    const server = http.createServer(app);
    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      resolve({
        server,
        baseUrl: `http://127.0.0.1:${port}`,
      });
    });
  });
}

test("GET /webhook verifies token and returns challenge", async () => {
  const { app } = createApp({
    config: {
      verifyToken: "my-verify-token",
      appSecret: "",
      fallbackReply: "fallback",
      nonTextReply: "text only",
      debounceMs: 0,
    },
    whatsapp: { markAsRead: async () => {}, sendTextMessage: async () => {} },
    ai: { generateReply: async () => "ok" },
    memory: new ConversationMemory(),
  });

  const { server, baseUrl } = await startTestServer(app);
  try {
    const okRes = await fetch(
      `${baseUrl}/webhook?hub.mode=subscribe&hub.verify_token=my-verify-token&hub.challenge=12345`
    );
    assert.equal(okRes.status, 200);
    assert.equal(await okRes.text(), "12345");

    const badRes = await fetch(
      `${baseUrl}/webhook?hub.mode=subscribe&hub.verify_token=wrong&hub.challenge=12345`
    );
    assert.equal(badRes.status, 403);
  } finally {
    server.close();
  }
});

test("POST /webhook validates x-hub-signature-256 and /leads checks ADMIN_TOKEN", async () => {
  const secret = "test-secret-123";
  const sentMessages = [];
  const storage = new BotStorage(":memory:");
  storage.saveLead({
    userId: "966500000000",
    clientName: "أحمد",
    serviceType: "web_development",
    projectSummary: "موقع شركة",
  });

  const { app } = createApp({
    config: {
      verifyToken: "tok",
      appSecret: secret,
      adminToken: "admin-secret",
      fallbackReply: "fallback",
      nonTextReply: "text only",
      debounceMs: 0,
    },
    whatsapp: {
      markAsRead: async () => {},
      sendTextMessage: async (phoneId, to, text) => {
        sentMessages.push({ phoneId, to, text });
      },
    },
    ai: { generateReply: async (text) => `Echo: ${text}` },
    storage,
    logger: { log: () => {}, warn: () => {}, error: () => {} },
  });

  const { server, baseUrl } = await startTestServer(app);
  try {
    const bodyStr = JSON.stringify({
      object: "whatsapp_business_account",
      entry: [
        {
          changes: [
            {
              value: {
                metadata: { phone_number_id: "phone-1" },
                messages: [
                  {
                    id: "wamid.1",
                    from: "966500000000",
                    type: "text",
                    text: { body: "مرحبا" },
                  },
                ],
              },
            },
          ],
        },
      ],
    });

    const unsignedRes = await fetch(`${baseUrl}/webhook`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: bodyStr,
    });
    assert.equal(unsignedRes.status, 401);

    const sig =
      "sha256=" + crypto.createHmac("sha256", secret).update(bodyStr).digest("hex");

    const signedRes = await fetch(`${baseUrl}/webhook`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-hub-signature-256": sig,
      },
      body: bodyStr,
    });
    assert.equal(signedRes.status, 200);
    assert.equal(await signedRes.text(), "EVENT_RECEIVED");

    await new Promise((r) => setTimeout(r, 20));
    assert.deepEqual(sentMessages, [
      { phoneId: "phone-1", to: "966500000000", text: "Echo: مرحبا" },
    ]);

    const unauthLeads = await fetch(`${baseUrl}/leads`);
    assert.equal(unauthLeads.status, 401);

    const authLeads = await fetch(`${baseUrl}/leads`, {
      headers: { Authorization: "Bearer admin-secret" },
    });
    assert.equal(authLeads.status, 200);
    const leadsBody = await authLeads.json();
    assert.equal(leadsBody.leads.length, 1);
    assert.equal(leadsBody.leads[0].clientName, "أحمد");
  } finally {
    server.close();
    storage.close();
  }
});

test("processIncomingMessage deduplicates IDs, handles non-text, and falls back on AI errors", async () => {
  const sent = [];
  let aiCalls = 0;

  const processMessage = createMessageProcessor({
    config: {
      fallbackReply: "تعذر الرد مؤقتاً",
      nonTextReply: "نستقبل الرسائل النصية فقط",
      debounceMs: 0,
    },
    whatsapp: {
      markAsRead: async () => {},
      sendTextMessage: async (_phoneId, to, text) => {
        sent.push({ to, text });
      },
    },
    ai: {
      generateReply: async (text) => {
        aiCalls += 1;
        if (text === "fail") throw new Error("boom");
        return "رد ذكي";
      },
    },
    memory: new ConversationMemory(),
    logger: { warn: () => {}, error: () => {} },
  });

  await processMessage("p1", {
    id: "m1",
    from: "u1",
    type: "text",
    text: { body: "سؤال" },
  });
  await processMessage("p1", {
    id: "m1",
    from: "u1",
    type: "text",
    text: { body: "سؤال" },
  });
  await processMessage("p1", {
    id: "m2",
    from: "u1",
    type: "sticker",
  });
  await processMessage("p1", {
    id: "m3",
    from: "u1",
    type: "text",
    text: { body: "fail" },
  });

  assert.equal(aiCalls, 2);
  assert.deepEqual(sent, [
    { to: "u1", text: "رد ذكي" },
    { to: "u1", text: "نستقبل الرسائل النصية فقط" },
    { to: "u1", text: "تعذر الرد مؤقتاً" },
  ]);
});

test("Interactive welcome buttons, human handoff pause/resume, and voice notes work together", async () => {
  const sentButtons = [];
  const sentTexts = [];
  const aiCalls = [];
  const storage = new BotStorage(":memory:");

  const processMessage = createMessageProcessor({
    config: {
      fallbackReply: "fallback",
      nonTextReply: "unsupported",
      debounceMs: 0,
      handoffPauseMinutes: 30,
      adminWhatsappNumber: "967700000001",
    },
    whatsapp: {
      markAsRead: async () => {},
      sendInteractiveButtons: async (_pid, to, body, buttons) => {
        sentButtons.push({ to, body, buttons });
      },
      sendTextMessage: async (_pid, to, text) => {
        sentTexts.push({ to, text });
      },
      downloadMedia: async (mediaId) => ({
        base64Data: "ZmFrZQ==",
        mimeType: mediaId === "aud-1" ? "audio/ogg; codecs=opus" : "image/jpeg",
      }),
    },
    ai: {
      generateReply: async (text, _history, options) => {
        aiCalls.push({ text, mediaCount: options?.media?.length || 0 });
        return "رد AI على الصوت";
      },
    },
    storage,
    logger: { log: () => {}, warn: () => {}, error: () => {} },
  });

  // 1. Greeting sends interactive welcome buttons
  await processMessage("p1", {
    id: "msg-1",
    from: "u1",
    type: "text",
    text: { body: "السلام عليكم" },
  });
  assert.equal(sentButtons.length, 1);
  assert.equal(sentButtons[0].buttons.length, 3);

  // 2. Voice note downloads audio and calls AI with media
  await processMessage("p1", {
    id: "msg-2",
    from: "u1",
    type: "audio",
    audio: { id: "aud-1" },
  });
  assert.equal(aiCalls.length, 1);
  assert.equal(aiCalls[0].mediaCount, 1);

  // 3. Clicking human_handoff pauses bot and notifies admin
  await processMessage("p1", {
    id: "msg-3",
    from: "u1",
    type: "interactive",
    interactive: { button_reply: { id: "human_handoff", title: "التحدث مع مختص" } },
  });
  assert.equal(storage.isHandedOff("u1"), true);
  assert.ok(sentTexts.some((m) => m.to === "967700000001"));

  // 4. Subsequent message while handed off is ignored by AI
  await processMessage("p1", {
    id: "msg-4",
    from: "u1",
    type: "text",
    text: { body: "هل أنتم هنا؟" },
  });
  assert.equal(aiCalls.length, 1);

  // 5. Typing resume command clears handoff
  await processMessage("p1", {
    id: "msg-5",
    from: "u1",
    type: "text",
    text: { body: "عودة للبوت" },
  });
  assert.equal(storage.isHandedOff("u1"), false);
  assert.equal(sentButtons.length, 2);

  storage.close();
});

test("Message debouncing batches rapid messages from the same customer", async () => {
  const aiPrompts = [];
  const sent = [];

  const processMessage = createMessageProcessor({
    config: {
      fallbackReply: "fallback",
      nonTextReply: "unsupported",
      debounceMs: 40,
    },
    whatsapp: {
      markAsRead: async () => {},
      sendTextMessage: async (_pid, to, text) => sent.push({ to, text }),
    },
    ai: {
      generateReply: async (text) => {
        aiPrompts.push(text);
        return "رد مجمّع";
      },
    },
    memory: new ConversationMemory(),
    logger: { log: () => {}, warn: () => {}, error: () => {} },
  });

  await processMessage("p1", { id: "d1", from: "u2", type: "text", text: { body: "سلام" } });
  await processMessage("p1", { id: "d2", from: "u2", type: "text", text: { body: "أبي موقع" } });

  await new Promise((r) => setTimeout(r, 90));
  assert.deepEqual(aiPrompts, ["سلام\nأبي موقع"]);
  assert.deepEqual(sent, [{ to: "u2", text: "رد مجمّع" }]);
});

test("AiService supports gemini, openai, multimodal inline_data, and save_project_lead tool call", async () => {
  let capturedUrl = "";
  let capturedBody = null;
  let geminiCallCount = 0;
  let capturedLead = null;

  const gemini = new AiService({
    provider: "gemini",
    apiKey: "gem-key",
    model: "gemini-3.5-flash-lite",
    knowledgeBase: "aptdev.cc",
    fetchImpl: async (url, init) => {
      capturedUrl = url;
      capturedBody = JSON.parse(init.body);
      geminiCallCount += 1;

      if (geminiCallCount === 1) {
        return {
          ok: true,
          json: async () => ({
            candidates: [
              {
                content: {
                  parts: [
                    {
                      functionCall: {
                        name: "save_project_lead",
                        args: {
                          client_name: "سالم",
                          service_type: "ai_agent",
                          project_summary: "وكيل واتساب لمتجر",
                        },
                      },
                    },
                  ],
                },
              },
            ],
          }),
        };
      }

      return {
        ok: true,
        json: async () => ({
          candidates: [
            { content: { parts: [{ text: "تم تسجيل طلبك يا سالم بنجاح!" }] } },
          ],
        }),
      };
    },
  });

  const gemReply = await gemini.generateReply(
    "اسمي سالم وأبي وكيل واتساب",
    [{ role: "user", text: "مرحبا" }],
    {
      media: { mimeType: "audio/ogg; codecs=opus", base64Data: "AAAA" },
      onLeadCaptured: async (args) => {
        capturedLead = args;
        return { id: 7 };
      },
    }
  );

  assert.equal(gemReply, "تم تسجيل طلبك يا سالم بنجاح!");
  assert.match(capturedUrl, /gemini-3\.5-flash-lite:generateContent$/);
  assert.equal(capturedLead.client_name, "سالم");
  assert.equal(capturedBody.contents[1].parts[1].inline_data.mime_type, "audio/ogg");

  const openai = new AiService({
    provider: "openai",
    apiKey: "oa-key",
    model: "gpt-4o-mini",
    fetchImpl: async (url, init) => {
      capturedUrl = url;
      capturedBody = JSON.parse(init.body);
      return {
        ok: true,
        json: async () => ({
          choices: [{ message: { content: "أهلاً بك!" } }],
        }),
      };
    },
  });

  const oaReply = await openai.generateReply("مرحبا");
  assert.equal(oaReply, "أهلاً بك!");
  assert.equal(capturedUrl, "https://api.openai.com/v1/chat/completions");
  assert.equal(capturedBody.messages[0].role, "system");
});

test("WhatsAppClient sendInteractiveButtons and downloadMedia work cleanly", async () => {
  const requests = [];
  const client = new WhatsAppClient({
    accessToken: "tok",
    apiVersion: "v22.0",
    fetchImpl: async (url, init) => {
      requests.push({ url, method: init.method, body: init.body });
      if (url.endsWith("/media-99")) {
        return {
          ok: true,
          json: async () => ({
            url: "https://lookaside.fbsbx.com/file/99",
            mime_type: "audio/ogg; codecs=opus",
            file_size: 4,
          }),
        };
      }
      if (url === "https://lookaside.fbsbx.com/file/99") {
        return {
          ok: true,
          headers: new Map(),
          arrayBuffer: async () => Uint8Array.from([1, 2, 3, 4]).buffer,
        };
      }
      return { ok: true, json: async () => ({ messages: [{ id: "wamid.out" }] }) };
    },
  });

  await client.sendInteractiveButtons("p1", "9677000", "اختر خدمة", [
    { id: "b1", title: "تطوير موقع ويب" },
  ]);
  const btnPayload = JSON.parse(requests[0].body);
  assert.equal(btnPayload.type, "interactive");
  assert.equal(btnPayload.interactive.action.buttons[0].reply.id, "b1");

  const media = await client.downloadMedia("media-99");
  assert.equal(media.base64Data, "AQIDBA==");
  assert.equal(media.mimeType, "audio/ogg; codecs=opus");
});

test("BotStorage persists turns, leads, and handoff state in SQLite", () => {
  const storage = new BotStorage(":memory:");
  storage.appendTurn("u1", "q1", "a1", 100);
  storage.appendTurn("u1", "q2", "a2", 200);
  storage.appendTurn("u1", "q3", "a3", 300);

  const history = storage.getHistory("u1", { maxTurns: 2, ttlMs: 1000, now: 500 });
  assert.equal(history.length, 4);
  assert.equal(history[0].text, "q2");
  assert.equal(history[3].text, "a3");

  storage.setHandoff("u1", 500, "manual", 1000);
  assert.equal(storage.isHandedOff("u1", 1200), true);
  assert.equal(storage.isHandedOff("u1", 1600), false);

  const lead = storage.saveLead({
    userId: "u1",
    clientName: "علي",
    serviceType: "both",
    projectSummary: "موقع ووكيل",
    now: 2000,
  });
  assert.equal(lead.id, 1);
  assert.equal(storage.listLeads().length, 1);

  storage.close();
});

test("ConversationMemory trims turns and expires old sessions", () => {
  const memory = new ConversationMemory({ maxTurns: 2, ttlMs: 1000 });
  memory.appendTurn("u1", "q1", "a1", 100);
  memory.appendTurn("u1", "q2", "a2", 200);
  memory.appendTurn("u1", "q3", "a3", 300);

  const history = memory.getHistory("u1", 500);
  assert.equal(history.length, 4);
  assert.equal(history[0].text, "q2");
  assert.equal(history[3].text, "a3");

  assert.deepEqual(memory.getHistory("u1", 2000), []);
});

test("splitLongMessage splits text beyond WhatsApp 4096 char limit", () => {
  const longText = "أ".repeat(5000);
  const chunks = splitLongMessage(longText);
  assert.equal(chunks.length, 2);
  assert.equal(chunks[0].length, 4096);
  assert.equal(chunks[1].length, 904);
});

test("extractIncomingMessages handles malformed payloads safely", () => {
  assert.deepEqual(extractIncomingMessages({}), []);
  assert.deepEqual(extractIncomingMessages({ object: "page", entry: [] }), []);
});
