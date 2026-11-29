
import express from "express";

import {
  getCommitDetailsController,
} from "../controllers/commit.controller.js";

const router = express.Router();

// GET /api/commits/:sha
router.get("/:sha", getCommitDetailsController);

export default router;
