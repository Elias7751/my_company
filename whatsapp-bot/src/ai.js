"use strict";

function buildSystemInstruction(knowledgeBase) {
  const baseRules = [
    "أنت مساعد خدمة عملاء ذكي ومهذب على واتساب.",
    "أجب بنفس لغة العميل (العربية أو الإنجليزية) بأسلوب واضح، ودود، ومختصر يناسب محادثات واتساب.",
    "اعتمد في إجاباتك على معلومات النشاط التجاري المرفقة أدناه فقط. إذا لم تجد المعلومة في النص المرفق، اعتذر بلطف وأخبر العميل أنك ستحيله لفريق الدعم أو تطلب منه توضيحاً أكثر دون اختراع أسعار أو مواعيد.",
  ];

  if (knowledgeBase) {
    baseRules.push(`\n--- معلومات النشاط التجاري ---\n${knowledgeBase}`);
  }

  return baseRules.join("\n");
}

const SAVE_LEAD_TOOL = {
  name: "save_project_lead",
  description:
    "Save a prospective client's project inquiry once they share their service need and project details (and optionally their name or contact preference).",
  parameters: {
    type: "OBJECT",
    properties: {
      client_name: {
        type: "STRING",
        description: "Client name if provided",
      },
      service_type: {
        type: "STRING",
        description: "One of: web_development, ai_agent, both, or other",
      },
      project_summary: {
        type: "STRING",
        description: "Concise summary of what the client wants built",
      },
      contact_info: {
        type: "STRING",
        description: "Optional email or preferred contact details provided by the client",
      },
    },
    required: ["service_type", "project_summary"],
  },
};

function normalizeMediaList(media) {
  if (!media) return [];
  const items = Array.isArray(media) ? media : [media];
  return items
    .filter((item) => item && item.base64Data && item.mimeType)
    .map((item) => ({
      mimeType: String(item.mimeType).split(";")[0].trim(),
      base64Data: item.base64Data,
    }));
}

class AiService {
  constructor({
    provider = "gemini",
    apiKey,
    model = "gemini-3.5-flash-lite",
    baseUrl = "https://api.openai.com/v1",
    knowledgeBase = "",
    fetchImpl = fetch,
  }) {
    this.provider = provider.toLowerCase();
    this.apiKey = apiKey;
    this.model = model;
    this.baseUrl = baseUrl.replace(/\/+$/, "");
    this.systemInstruction = buildSystemInstruction(knowledgeBase);
    this.fetch = fetchImpl;
  }

  async generateReply(userText, history = [], options = {}) {
    if (!this.apiKey || this.apiKey.startsWith("ADD_")) {
      throw new Error("AI_API_KEY is missing");
    }

    if (this.provider === "gemini") {
      return this.#callGemini(userText, history, options);
    }

    if (this.provider === "openai") {
      return this.#callOpenAi(userText, history, options);
    }

    throw new Error(`Unsupported AI_PROVIDER: ${this.provider}`);
  }

  async #postGemini(url, payload) {
    const response = await this.fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": this.apiKey,
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorBody = await response.text();
      throw new Error(`Gemini API error (${response.status}): ${errorBody}`);
    }

    return response.json();
  }

  async #callGemini(userText, history, options = {}) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      this.model
    )}:generateContent`;

    const mediaList = normalizeMediaList(options.media);
    const userParts = [];
    if (userText) {
      userParts.push({ text: userText });
    }
    for (const item of mediaList) {
      userParts.push({
        inline_data: {
          mime_type: item.mimeType,
          data: item.base64Data,
        },
      });
    }
    if (userParts.length === 0) {
      userParts.push({ text: "" });
    }

    const contents = [
      ...history.map((turn) => ({
        role: turn.role === "assistant" ? "model" : "user",
        parts: [{ text: turn.text }],
      })),
      { role: "user", parts: userParts },
    ];

    const basePayload = {
      system_instruction: {
        parts: [{ text: this.systemInstruction }],
      },
      generationConfig: {
        temperature: 0.4,
        maxOutputTokens: 600,
      },
    };

    if (typeof options.onLeadCaptured === "function") {
      basePayload.tools = [{ function_declarations: [SAVE_LEAD_TOOL] }];
    }

    for (let attempt = 0; attempt < 2; attempt += 1) {
      const data = await this.#postGemini(url, { ...basePayload, contents });
      const candidateContent = data?.candidates?.[0]?.content;
      const parts = Array.isArray(candidateContent?.parts) ? candidateContent.parts : [];
      const functionCallPart = parts.find((p) => p.functionCall);

      if (functionCallPart && typeof options.onLeadCaptured === "function") {
        const fnCall = functionCallPart.functionCall;
        let toolResult = { ok: false };
        if (fnCall.name === "save_project_lead") {
          const saved = await options.onLeadCaptured(fnCall.args || {});
          toolResult = { ok: true, leadId: saved?.id ?? null };
        }

        contents.push({ role: "model", parts });
        contents.push({
          role: "user",
          parts: [
            {
              functionResponse: {
                name: fnCall.name,
                response: toolResult,
              },
            },
          ],
        });
        continue;
      }

      const reply = parts.map((p) => p.text || "").join("").trim();
      if (!reply) {
        throw new Error("Gemini API returned an empty reply");
      }
      return reply;
    }

    throw new Error("Gemini API exceeded function call rounds");
  }

  async #callOpenAi(userText, history, options = {}) {
    const url = `${this.baseUrl}/chat/completions`;
    const mediaList = normalizeMediaList(options.media).filter((m) =>
      m.mimeType.startsWith("image/")
    );

    const userContent =
      mediaList.length > 0
        ? [
            ...(userText ? [{ type: "text", text: userText }] : []),
            ...mediaList.map((m) => ({
              type: "image_url",
              image_url: { url: `data:${m.mimeType};base64,${m.base64Data}` },
            })),
          ]
        : userText;

    const messages = [
      { role: "system", content: this.systemInstruction },
      ...history.map((turn) => ({
        role: turn.role === "assistant" ? "assistant" : "user",
        content: turn.text,
      })),
      { role: "user", content: userContent },
    ];

    const response = await this.fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify({
        model: this.model,
        messages,
        temperature: 0.4,
        max_tokens: 600,
      }),
    });

    if (!response.ok) {
      const errorBody = await response.text();
      throw new Error(`OpenAI API error (${response.status}): ${errorBody}`);
    }

    const data = await response.json();
    const reply = data?.choices?.[0]?.message?.content?.trim();

    if (!reply) {
      throw new Error("OpenAI API returned an empty reply");
    }

    return reply;
  }
}

module.exports = {
  AiService,
  buildSystemInstruction,
};
