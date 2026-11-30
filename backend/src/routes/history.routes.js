
import express from "express";

import {
    createHistory,
    getHistory,
    getHistoryById,
    deleteHistory
} from "../controllers/history.controller.js";

const router = express.Router();

router.post("/", createHistory);
router.get("/", getHistory);
router.get("/:id", getHistoryById);
router.delete("/:id", deleteHistory);

export default router;
