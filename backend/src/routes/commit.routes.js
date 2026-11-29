
import express from "express";

import {
  getCommitDetailsController,
  summarizeCommitController,
} from "../controllers/commit.controller.js";

const router = express.Router();

// GET /api/commits/:sha
router.get("/:sha", getCommitDetailsController);

// POST /api/commits/:sha/summarize
router.post("/:sha/summarize", summarizeCommitController);

export default router;
