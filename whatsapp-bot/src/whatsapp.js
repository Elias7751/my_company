"use strict";

const MAX_WHATSAPP_TEXT_LENGTH = 4096;

function splitLongMessage(text, maxLength = MAX_WHATSAPP_TEXT_LENGTH) {
  const normalized = String(text || "").trim();
  if (!normalized) return [];
  if (normalized.length <= maxLength) return [normalized];

  const chunks = [];
  let remaining = normalized;

  while (remaining.length > maxLength) {
    let splitIndex = remaining.lastIndexOf("\n", maxLength);
    if (splitIndex <= 0) {
      splitIndex = remaining.lastIndexOf(" ", maxLength);
    }
    if (splitIndex <= 0) {
      splitIndex = maxLength;
    }

    chunks.push(remaining.slice(0, splitIndex).trim());
    remaining = remaining.slice(splitIndex).trim();
  }

  if (remaining.length > 0) {
    chunks.push(remaining);
  }

  return chunks;
}

class WhatsAppClient {
  constructor({ accessToken, apiVersion = "v22.0", fetchImpl = fetch }) {
    this.accessToken = accessToken;
    this.apiVersion = apiVersion;
    this.fetch = fetchImpl;
  }

  async #postMessage(phoneNumberId, payload) {
    const url = `https://graph.facebook.com/${this.apiVersion}/${phoneNumberId}/messages`;
    const response = await this.fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${this.accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`WhatsApp API error (${response.status}): ${errorText}`);
    }

    return response.json();
  }

  async markAsRead(phoneNumberId, messageId) {
    if (!phoneNumberId || !messageId) return null;

    return this.#postMessage(phoneNumberId, {
      messaging_product: "whatsapp",
      status: "read",
      message_id: messageId,
    });
  }

  async sendTextMessage(phoneNumberId, to, text) {
    const chunks = splitLongMessage(text);
    const results = [];

    for (const chunk of chunks) {
      const result = await this.#postMessage(phoneNumberId, {
        messaging_product: "whatsapp",
        recipient_type: "individual",
        to,
        type: "text",
        text: {
          preview_url: false,
          body: chunk,
        },
      });
      results.push(result);
    }

    return results;
  }

  async sendInteractiveButtons(phoneNumberId, to, bodyText, buttons) {
    const validButtons = (buttons || []).slice(0, 3).map((btn) => ({
      type: "reply",
      reply: {
        id: String(btn.id),
        title: String(btn.title).slice(0, 20),
      },
    }));

    return this.#postMessage(phoneNumberId, {
      messaging_product: "whatsapp",
      recipient_type: "individual",
      to,
      type: "interactive",
      interactive: {
        type: "button",
        body: {
          text: String(bodyText).slice(0, 1024),
        },
        action: {
          buttons: validButtons,
        },
      },
    });
  }

  async downloadMedia(mediaId, maxBytes = 10 * 1024 * 1024) {
    if (!mediaId) {
      throw new Error("Missing media ID");
    }

    const metaUrl = `https://graph.facebook.com/${this.apiVersion}/${encodeURIComponent(mediaId)}`;
    const metaRes = await this.fetch(metaUrl, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${this.accessToken}`,
      },
    });

    if (!metaRes.ok) {
      const errorText = await metaRes.text();
      throw new Error(`WhatsApp Media lookup error (${metaRes.status}): ${errorText}`);
    }

    const meta = await metaRes.json();
    if (!meta?.url) {
      throw new Error("WhatsApp Media response missing download URL");
    }

    if (typeof meta.file_size === "number" && meta.file_size > maxBytes) {
      throw new Error(`Media file exceeds max size (${meta.file_size} bytes)`);
    }

    const fileRes = await this.fetch(meta.url, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${this.accessToken}`,
      },
    });

    if (!fileRes.ok) {
      const errorText = await fileRes.text();
      throw new Error(`WhatsApp Media download error (${fileRes.status}): ${errorText}`);
    }

    const arrayBuffer = await fileRes.arrayBuffer();
    if (arrayBuffer.byteLength > maxBytes) {
      throw new Error(`Downloaded media exceeds max size (${arrayBuffer.byteLength} bytes)`);
    }

    return {
      base64Data: Buffer.from(arrayBuffer).toString("base64"),
      mimeType: meta.mime_type || fileRes.headers.get("content-type") || "application/octet-stream",
    };
  }
}

module.exports = {
  WhatsAppClient,
  splitLongMessage,
  MAX_WHATSAPP_TEXT_LENGTH,
};
