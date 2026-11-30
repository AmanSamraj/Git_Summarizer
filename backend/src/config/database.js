
import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pg;

const databaseUrl = process.env.DATABASE_URL;

const pool = databaseUrl
    ? new Pool({
        connectionString: databaseUrl,
        ssl: process.env.DB_SSL === "true"
            ? { rejectUnauthorized: false }
            : undefined,
        max: 10,
        idleTimeoutMillis: 30000,
        connectionTimeoutMillis: 10000
    })
    : null;

if (pool) {
    pool.on("error", (error) => {
        console.error("Unexpected PostgreSQL error:", error.message);
    });
}

export async function query(text, params = []) {
    if (!pool) {
        throw new Error(
            "DATABASE_URL is missing in the .env file."
        );
    }

    return pool.query(text, params);
}

export async function testDatabaseConnection() {
    if (!pool) {
        throw new Error("DATABASE_URL is missing in .env.");
    }

    const result = await pool.query(
        "SELECT NOW() AS current_time"
    );

    return result.rows[0];
}

export async function closeDatabaseConnection() {
    if (pool) {
        await pool.end();
    }
}

export default pool;
