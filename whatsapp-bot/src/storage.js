"use strict";

const fs = require("fs");
const path = require("path");
const { DatabaseSync } = require("node:sqlite");

class BotStorage {
  constructor(dbPath = ":memory:") {
    if (dbPath !== ":memory:") {
      fs.mkdirSync(path.dirname(dbPath), { recursive: true });
    }

    this.db = new DatabaseSync(dbPath);
    this.#initSchema();
  }

  #initSchema() {
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS messages (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id TEXT NOT NULL,
        role TEXT NOT NULL,
        text TEXT NOT NULL,
        created_at INTEGER NOT NULL
      );
      CREATE INDEX IF NOT EXISTS idx_messages_user ON messages (user_id, id);

      CREATE TABLE IF NOT EXISTS leads (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id TEXT NOT NULL,
        client_name TEXT,
        service_type TEXT,
        project_summary TEXT NOT NULL,
        contact_info TEXT,
        created_at INTEGER NOT NULL
      );

      CREATE TABLE IF NOT EXISTS handoffs (
        user_id TEXT PRIMARY KEY,
        paused_until INTEGER NOT NULL,
        reason TEXT,
        updated_at INTEGER NOT NULL
      );
    `);
  }

  getHistory(userId, { maxTurns = 10, ttlMs = 24 * 60 * 60 * 1000, now = Date.now() } = {}) {
    const cutoff = now - ttlMs;
    const rows = this.db
      .prepare(
        `SELECT role, text, created_at FROM messages
         WHERE user_id = ? AND created_at >= ?
         ORDER BY id DESC LIMIT ?`
      )
      .all(userId, cutoff, maxTurns * 2);

    return rows.reverse().map((r) => ({ role: r.role, text: r.text }));
  }

  appendTurn(userId, userText, assistantText, now = Date.now()) {
    const insert = this.db.prepare(
      `INSERT INTO messages (user_id, role, text, created_at) VALUES (?, ?, ?, ?)`
    );
    insert.run(userId, "user", userText, now);
    insert.run(userId, "assistant", assistantText, now);
  }

  clearHistory(userId) {
    this.db.prepare(`DELETE FROM messages WHERE user_id = ?`).run(userId);
  }

  saveLead({ userId, clientName = "", serviceType = "", projectSummary, contactInfo = "", now = Date.now() }) {
    const result = this.db
      .prepare(
        `INSERT INTO leads (user_id, client_name, service_type, project_summary, contact_info, created_at)
         VALUES (?, ?, ?, ?, ?, ?)`
      )
      .run(userId, clientName, serviceType, projectSummary, contactInfo, now);

    return {
      id: Number(result.lastInsertRowid),
      userId,
      clientName,
      serviceType,
      projectSummary,
      contactInfo,
      createdAt: now,
    };
  }

  listLeads(limit = 50) {
    return this.db
      .prepare(
        `SELECT id, user_id AS userId, client_name AS clientName, service_type AS serviceType,
                project_summary AS projectSummary, contact_info AS contactInfo, created_at AS createdAt
         FROM leads ORDER BY id DESC LIMIT ?`
      )
      .all(limit);
  }

  setHandoff(userId, durationMs, reason = "requested_human", now = Date.now()) {
    const pausedUntil = now + durationMs;
    this.db
      .prepare(
        `INSERT INTO handoffs (user_id, paused_until, reason, updated_at)
         VALUES (?, ?, ?, ?)
         ON CONFLICT(user_id) DO UPDATE SET
           paused_until = excluded.paused_until,
           reason = excluded.reason,
           updated_at = excluded.updated_at`
      )
      .run(userId, pausedUntil, reason, now);
    return pausedUntil;
  }

  isHandedOff(userId, now = Date.now()) {
    const row = this.db
      .prepare(`SELECT paused_until FROM handoffs WHERE user_id = ?`)
      .get(userId);
    if (!row) return false;

    if (row.paused_until <= now) {
      this.db.prepare(`DELETE FROM handoffs WHERE user_id = ?`).run(userId);
      return false;
    }
    return true;
  }

  clearHandoff(userId) {
    this.db.prepare(`DELETE FROM handoffs WHERE user_id = ?`).run(userId);
  }

  close() {
    this.db.close();
  }
}

module.exports = {
  BotStorage,
};
