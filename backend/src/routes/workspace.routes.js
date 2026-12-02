import express from "express";

import {
  getDashboard,
  getAnalytics,
  generateReport,
  getSettings,
  updateSettings,
} from "../controllers/workspace.controller.js";

const router = express.Router();

router.get("/dashboard", getDashboard);

router.get("/analytics", getAnalytics);

router.get("/reports", generateReport);

router.get("/settings", getSettings);
router.put("/settings", updateSettings);

export default router;