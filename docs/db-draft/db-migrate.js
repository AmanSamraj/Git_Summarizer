const fs = require("fs");
const path = require("path");
const pool = require("./index");

async function migrate() {
  try {
    const schema = fs.readFileSync(path.join(__dirname, "schema.sql"), "utf-8");
    await pool.query(schema);
    console.log("✅ Database migrated successfully");
  } catch (err) {
    console.error("❌ Migration failed:", err.message);
  } finally {
    await pool.end();
  }
}

migrate();
