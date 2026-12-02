
import express from "express";

import {
  projectSummaryController,
  multipleCommitSummaryController,
  releaseNotesController,
} from "../controllers/ai.controller.js";

const router = express.Router();

// POST /api/summary/project
router.post("/project", projectSummaryController);

// POST /api/summary/commits
router.post("/commits", multipleCommitSummaryController);

// POST /api/summary/release-notes
router.post("/release-notes", releaseNotesController);

export default router;
