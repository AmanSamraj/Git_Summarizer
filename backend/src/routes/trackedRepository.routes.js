import express from "express";

import {
  addTrackedRepository,
  getTrackedRepositories,
  deleteTrackedRepository,
} from "../controllers/trackedRepository.controller.js";

const router = express.Router();

router.post("/", addTrackedRepository);
router.get("/", getTrackedRepositories);
router.delete("/:id", deleteTrackedRepository);

export default router;