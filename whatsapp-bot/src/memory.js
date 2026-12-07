"use strict";

class ConversationMemory {
  constructor({ maxTurns = 10, ttlMs = 30 * 60 * 1000 } = {}) {
    this.maxTurns = maxTurns;
    this.ttlMs = ttlMs;
    this.sessions = new Map();
  }

  getHistory(userId, now = Date.now()) {
    const session = this.sessions.get(userId);
    if (!session) return [];

    if (now - session.updatedAt > this.ttlMs) {
      this.sessions.delete(userId);
      return [];
    }

    return session.messages.slice();
  }

  appendTurn(userId, userText, assistantText, now = Date.now()) {
    const existing = this.getHistory(userId, now);
    existing.push(
      { role: "user", text: userText },
      { role: "assistant", text: assistantText }
    );

    const maxMessages = this.maxTurns * 2;
    const trimmed =
      existing.length > maxMessages ? existing.slice(existing.length - maxMessages) : existing;

    this.sessions.set(userId, {
      updatedAt: now,
      messages: trimmed,
    });
  }

  clear(userId) {
    this.sessions.delete(userId);
  }
}

module.exports = {
  ConversationMemory,
};
