import express from "express";

import {
  getPullRequests,
} from "../controllers/pullRequest.controller.js";

const router = express.Router();

router.get("/:owner/:repo", getPullRequests);

export default router;