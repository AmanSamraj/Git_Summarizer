
import { query } from "../config/database.js";

const isValidId = (id) =>
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);

export async function createHistory(req, res, next) {
    try {
        const {
            repositoryName,
            repositoryUrl,
            summary
        } = req.body;

        if (
            typeof repositoryName !== "string" ||
            !repositoryName.trim() ||
            typeof repositoryUrl !== "string" ||
            !repositoryUrl.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Repository name and repository URL are required."
            });
        }

        if (
            !/^https:\/\/github\.com\/[^/]+\/[^/]+\/?$/i.test(repositoryUrl.trim())
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid GitHub repository URL."
            });
        }

        const result = await query(
            `INSERT INTO search_history
                (repository_name, repository_url, summary, status)
             VALUES ($1, $2, $3, $4)
             RETURNING *`,
            [
                repositoryName.trim(),
                repositoryUrl.trim().replace(/\/$/, ""),
                summary ?? null,
                "completed"
            ]
        );

        return res.status(201).json({
            success: true,
            message: "Repository analysis saved to history.",
            data: result.rows[0]
        });
    } catch (error) {
        next(error);
    }
}

export async function getHistory(req, res, next) {
    try {
        const page = Math.max(Number.parseInt(req.query.page, 10) || 1, 1);
        const limit = Math.min(
            Math.max(Number.parseInt(req.query.limit, 10) || 10, 1),
            100
        );

        const offset = (page - 1) * limit;

        const result = await query(
            `SELECT *
             FROM search_history
             ORDER BY created_at DESC
             LIMIT $1 OFFSET $2`,
            [limit, offset]
        );

        const countResult = await query(
            "SELECT COUNT(*)::int AS total FROM search_history"
        );

        const total = countResult.rows[0].total;

        return res.status(200).json({
            success: true,
            data: result.rows,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit)
            }
        });
    } catch (error) {
        next(error);
    }
}

export async function getHistoryById(req, res, next) {
    try {
        const { id } = req.params;

        if (!isValidId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid history ID."
            });
        }

        const result = await query(
            "SELECT * FROM search_history WHERE id = $1",
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "History record not found."
            });
        }

        return res.status(200).json({
            success: true,
            data: result.rows[0]
        });
    } catch (error) {
        next(error);
    }
}

export async function deleteHistory(req, res, next) {
    try {
        const { id } = req.params;

        if (!isValidId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid history ID."
            });
        }

        const result = await query(
            "DELETE FROM search_history WHERE id = $1 RETURNING id",
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "History record not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "History record deleted successfully."
        });
    } catch (error) {
        next(error);
    }
}
