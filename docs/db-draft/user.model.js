const db = require("../db");

function create({ username, email }) {
  const stmt = db.prepare(`INSERT INTO users (username, email) VALUES (?, ?)`);
  const result = stmt.run(username ?? null, email ?? null);
  return result.lastInsertRowid;
}

function findByEmail(email) {
  return db.prepare(`SELECT * FROM users WHERE email = ?`).get(email);
}

function findById(id) {
  return db.prepare(`SELECT * FROM users WHERE id = ?`).get(id);
}

module.exports = { create, findByEmail, findById };
