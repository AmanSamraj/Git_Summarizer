const fs = require("fs");
const path = require("path");
const db = require("./index");

const schemaPath = path.join(__dirname, "schema.sql");
const schema = fs.readFileSync(schemaPath, "utf-8");

try {
  db.exec(schema);
  console.log("✅ Database migrated successfully");
} catch (err) {
  console.error("❌ Migration failed:", err.message);
  process.exit(1);
} finally {
  db.close();
}
