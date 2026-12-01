import { query } from "../config/database.js";
import { analyzeRepository } from "../services/github.service.js";

const isValidId = (id) =>
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);

// POST /api/repositories/tracked
export async function addTrackedRepository(req, res, next) {
  try {
    const { url } = req.body;

    if (!url || typeof url !== "string") {
      return res.status(400).json({
        success: false,
        message: "GitHub repository URL is required.",
      });
    }

    const repository = await analyzeRepository(url);

    const result = await query(
      `INSERT INTO tracked_repositories (
          repository_name,
          repository_full_name,
          repository_url,
          description,
          language,
          stars,
          forks
       )
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       ON CONFLICT (repository_full_name)
       DO UPDATE SET
          description = EXCLUDED.description,
          language = EXCLUDED.language,
          stars = EXCLUDED.stars,
          forks = EXCLUDED.forks,
          updated_at = NOW()
       RETURNING *`,
      [
        repository.name,
        repository.full_name,
        repository.html_url,
        repository.description,
        repository.language,
        repository.stars,
        repository.forks,
      ]
    );

    return res.status(201).json({
      success: true,
      message: "Repository added to tracked repositories.",
      data: result.rows[0],
    });
  } catch (error) {
    next(error);
  }
}

// GET /api/repositories/tracked
export async function getTrackedRepositories(req, res, next) {
  try {
    const result = await query(
      `SELECT *
       FROM tracked_repositories
       ORDER BY created_at DESC`
    );

    return res.status(200).json({
      success: true,
      count: result.rows.length,
      data: result.rows,
    });
  } catch (error) {
    next(error);
  }
}

// DELETE /api/repositories/tracked/:id
export async function deleteTrackedRepository(req, res, next) {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid repository ID.",
      });
    }

    const result = await query(
      `DELETE FROM tracked_repositories
       WHERE id = $1
       RETURNING id`,
      [id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: "Tracked repository not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Repository removed from tracked repositories.",
    });
  } catch (error) {
    next(error);
  }
}