const db = require("../db");

async function create({
  userId,
  repoUrl,
  owner,
  repoName,
  commitHash,
  summary,
}) {
  const result = await db.query(
    `INSERT INTO search_history
      (user_id, repo_url, owner, repo_name, commit_hash, summary_json)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING id`,
    [
      userId ?? null,
      repoUrl,
      owner,
      repoName,
      commitHash ?? null,
      summary ?? null,
    ],
  );
  return result.rows[0].id;
}

async function findByUser(userId) {
  const result = await db.query(
    `SELECT * FROM search_history WHERE user_id = $1 ORDER BY created_at DESC`,
    [userId],
  );
  return result.rows;
}

async function findByRepo(repoUrl) {
  const result = await db.query(
    `SELECT * FROM search_history WHERE repo_url = $1 ORDER BY created_at DESC`,
    [repoUrl],
  );
  return result.rows;
}

async function deleteById(id) {
  const result = await db.query(`DELETE FROM search_history WHERE id = $1`, [
    id,
  ]);
  return result.rowCount;
}

module.exports = { create, findByUser, findByRepo, deleteById };
