
import express from "express";

import {
  analyzeRepositoryController,
  getRepositoryCommitsController,
} from "../controllers/repository.controller.js";

const router = express.Router();

// POST /api/repositories/analyze
router.post("/analyze", analyzeRepositoryController);

// GET /api/repositories/:owner/:repo/commits
router.get("/:owner/:repo/commits", getRepositoryCommitsController);

export default router;
