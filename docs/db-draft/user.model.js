const db = require("../db");

async function create({ username, email }) {
  const result = await db.query(
    `INSERT INTO users (username, email) VALUES ($1, $2) RETURNING id`,
    [username, email],
  );
  return result.rows[0].id;
}

async function findByEmail(email) {
  const result = await db.query(`SELECT * FROM users WHERE email = $1`, [
    email,
  ]);
  return result.rows[0] || null;
}

async function findById(id) {
  const result = await db.query(`SELECT * FROM users WHERE id = $1`, [id]);
  return result.rows[0] || null;
}

module.exports = { create, findByEmail, findById };
