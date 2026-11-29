const db = require("../db");

function create({ userId, repoUrl, title, summary }) {
  const stmt = db.prepare(`
    INSERT INTO saved_summaries (user_id, repo_url, title, summary_json)
    VALUES (?, ?, ?, ?)
  `);
  const result = stmt.run(
    userId ?? null,
    repoUrl,
    title ?? null,
    JSON.stringify(summary),
  );
  return result.lastInsertRowid;
}

function findByUser(userId) {
  const rows = db
    .prepare(
      `SELECT * FROM saved_summaries WHERE user_id = ? ORDER BY created_at DESC`,
    )
    .all(userId);
  return rows.map(parseRow);
}

function deleteById(id) {
  return db.prepare(`DELETE FROM saved_summaries WHERE id = ?`).run(id);
}

function parseRow(row) {
  return { ...row, summary_json: JSON.parse(row.summary_json) };
}

module.exports = { create, findByUser, deleteById };
