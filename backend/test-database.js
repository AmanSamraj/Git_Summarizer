
import {
    testDatabaseConnection,
    closeDatabaseConnection
} from "./src/config/database.js";

async function checkDatabase() {
    try {
        console.log("Checking PostgreSQL connection...");

        const result = await testDatabaseConnection();

        console.log("PostgreSQL connected successfully!");
        console.log("Database server time:", result.current_time);

    } catch (error) {
        console.error("Database connection failed:");
        console.error(error.message);

        process.exitCode = 1;
    } finally {
        await closeDatabaseConnection();
    }
}

checkDatabase();
