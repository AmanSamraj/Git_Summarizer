
import express from "express";

import {
    createSavedSummary,
    getSavedSummaries,
    deleteSavedSummary
} from "../controllers/savedSummary.controller.js";

const router = express.Router();

router.post("/", createSavedSummary);
router.get("/", getSavedSummaries);
router.delete("/:id", deleteSavedSummary);

export default router;
