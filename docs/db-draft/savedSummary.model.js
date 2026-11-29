const db = require("../db");

async function create({ userId, repoUrl, title, summary }) {
  const result = await db.query(
    `INSERT INTO saved_summaries (user_id, repo_url, title, summary_json)
     VALUES ($1, $2, $3, $4)
     RETURNING id`,
    [userId ?? null, repoUrl, title ?? null, summary],
  );
  return result.rows[0].id;
}

async function findByUser(userId) {
  const result = await db.query(
    `SELECT * FROM saved_summaries WHERE user_id = $1 ORDER BY created_at DESC`,
    [userId],
  );
  return result.rows;
}

async function deleteById(id) {
  const result = await db.query(`DELETE FROM saved_summaries WHERE id = $1`, [
    id,
  ]);
  return result.rowCount;
}

module.exports = { create, findByUser, deleteById };
