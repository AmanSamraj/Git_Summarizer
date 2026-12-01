import "dotenv/config";

import express from "express";
import cors from "cors";

import healthRoutes from "./routes/health.routes.js";
import repositoryRoutes from "./routes/repository.routes.js";
import commitRoutes from "./routes/commit.routes.js";
import aiRoutes from "./routes/ai.routes.js";
import historyRoutes from "./routes/history.routes.js";
import savedSummaryRoutes from "./routes/savedSummary.routes.js";
import trackedRepositoryRoutes from "./routes/trackedRepository.routes.js";
import workspaceRoutes from "./routes/workspace.routes.js";
import pullRequestRoutes from "./routes/pullRequest.routes.js";

import {
  notFoundHandler,
  errorHandler,
} from "./middleware/error.middleware.js";

const app = express();

const allowedOrigins = (
  process.env.FRONTEND_URL || "http://localhost:5173"
)
  .split(",")
  .map((origin) => origin.trim());

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(
        new Error("This frontend origin is not allowed by CORS.")
      );
    },
  })
);

app.use(express.json({ limit: "2mb" }));

app.get("/", (req, res) => {
  return res.status(200).json({
    success: true,
    message: "Welcome to GitSummarizer Backend API",
  });
});

// Health
app.use("/api/health", healthRoutes);

// GitHub repositories
app.use("/api/repositories", repositoryRoutes);
app.use("/api/repositories/tracked", trackedRepositoryRoutes);

// Commits
app.use("/api/commits", commitRoutes);

// AI summaries
app.use("/api/summary", aiRoutes);

// Database features
app.use("/api/history", historyRoutes);
app.use("/api/saved-summaries", savedSummaryRoutes);

// Dashboard, analytics, reports, settings
app.use("/api", workspaceRoutes);

// Pull requests
app.use("/api/pull-requests", pullRequestRoutes);

// Error handling
app.use(notFoundHandler);
app.use(errorHandler);

export default app;