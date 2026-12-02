const db = require("../db");

function create({ userId, repoUrl, owner, repoName, commitHash, summary }) {
  const stmt = db.prepare(`
    INSERT INTO search_history
      (user_id, repo_url, owner, repo_name, commit_hash, summary_json)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  const result = stmt.run(
    userId ?? null,
    repoUrl,
    owner,
    repoName,
    commitHash ?? null,
    JSON.stringify(summary ?? null),
  );
  return result.lastInsertRowid;
}

function findByUser(userId) {
  const rows = db
    .prepare(
      `SELECT * FROM search_history WHERE user_id = ? ORDER BY created_at DESC`,
    )
    .all(userId);
  return rows.map(parseRow);
}

function findByRepo(repoUrl) {
  const rows = db
    .prepare(
      `SELECT * FROM search_history WHERE repo_url = ? ORDER BY created_at DESC`,
    )
    .all(repoUrl);
  return rows.map(parseRow);
}

function deleteById(id) {
  return db.prepare(`DELETE FROM search_history WHERE id = ?`).run(id);
}

function parseRow(row) {
  return {
    ...row,
    summary_json: row.summary_json ? JSON.parse(row.summary_json) : null,
  };
}

module.exports = { create, findByUser, findByRepo, deleteById };
