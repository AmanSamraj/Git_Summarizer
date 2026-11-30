
import { query } from "../config/database.js";

const isValidId = (id) =>
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);

export async function createSavedSummary(req, res, next) {
    try {
        const {
            title,
            summary,
            repositoryName,
            repositoryUrl,
            searchHistoryId
        } = req.body;

        if (
            typeof title !== "string" ||
            !title.trim() ||
            summary === undefined ||
            summary === null
        ) {
            return res.status(400).json({
                success: false,
                message: "A title and summary are required."
            });
        }

        if (typeof summary !== "object") {
            return res.status(400).json({
                success: false,
                message: "Summary must be a JSON object or array."
            });
        }

        if (
            searchHistoryId &&
            !isValidId(searchHistoryId)
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid search history ID."
            });
        }

        const result = await query(
            `INSERT INTO saved_summaries
                (
                    search_history_id,
                    title,
                    summary,
                    repository_name,
                    repository_url
                )
             VALUES ($1, $2, $3, $4, $5)
             RETURNING *`,
            [
                searchHistoryId || null,
                title.trim(),
                JSON.stringify(summary),
                repositoryName || null,
                repositoryUrl || null
            ]
        );

        return res.status(201).json({
            success: true,
            message: "Summary saved successfully.",
            data: result.rows[0]
        });
    } catch (error) {
        next(error);
    }
}

export async function getSavedSummaries(req, res, next) {
    try {
        const result = await query(
            `SELECT *
             FROM saved_summaries
             ORDER BY created_at DESC`
        );

        return res.status(200).json({
            success: true,
            count: result.rows.length,
            data: result.rows
        });
    } catch (error) {
        next(error);
    }
}

export async function deleteSavedSummary(req, res, next) {
    try {
        const { id } = req.params;

        if (!isValidId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid saved summary ID."
            });
        }

        const result = await query(
            "DELETE FROM saved_summaries WHERE id = $1 RETURNING id",
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Saved summary not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Saved summary deleted successfully."
        });
    } catch (error) {
        next(error);
    }
}
