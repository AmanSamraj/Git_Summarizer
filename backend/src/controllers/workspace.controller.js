import { query } from "../config/database.js";

import {
  getRepositoryCommits,
  getRepositoryPullRequests,
} from "../services/github.service.js";

// GET /api/dashboard
export async function getDashboard(req, res, next) {
  try {
    const [
      historyResult,
      savedResult,
      repositoriesResult,
      recentHistoryResult,
    ] = await Promise.all([
      query(
        "SELECT COUNT(*)::int AS total FROM search_history"
      ),
      query(
        "SELECT COUNT(*)::int AS total FROM saved_summaries"
      ),
      query(
        "SELECT COUNT(*)::int AS total FROM tracked_repositories"
      ),
      query(
        `SELECT id, repository_name, repository_url, status, created_at
         FROM search_history
         ORDER BY created_at DESC
         LIMIT 5`
      ),
    ]);

    return res.status(200).json({
      success: true,
      data: {
        totalAnalyses: historyResult.rows[0].total,
        savedSummaries: savedResult.rows[0].total,
        trackedRepositories: repositoriesResult.rows[0].total,
        recentActivity: recentHistoryResult.rows,
      },
    });
  } catch (error) {
    next(error);
  }
}

// GET /api/analytics?owner=facebook&repo=react&period=7
export async function getAnalytics(req, res, next) {
  try {
    const { owner, repo } = req.query;

    const period = Math.min(
      Math.max(Number.parseInt(req.query.period, 10) || 7, 1),
      90
    );

    if (!owner || !repo) {
      return res.status(400).json({
        success: false,
        message: "Repository owner and name are required.",
      });
    }

    const commits = await getRepositoryCommits(owner, repo, 1);

    const startDate = new Date();
    startDate.setDate(startDate.getDate() - period + 1);
    startDate.setHours(0, 0, 0, 0);

    const filteredCommits = commits.filter((commit) => {
      if (!commit.date) return false;

      return new Date(commit.date) >= startDate;
    });

    const activityMap = new Map();

    for (let i = 0; i < period; i++) {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + i);

      const key = date.toISOString().slice(0, 10);

      activityMap.set(key, {
        date: key,
        commits: 0,
      });
    }

    for (const commit of filteredCommits) {
      const key = new Date(commit.date).toISOString().slice(0, 10);

      if (activityMap.has(key)) {
        activityMap.get(key).commits += 1;
      }
    }

    const categoryMap = {};

    for (const commit of filteredCommits) {
      const category = commit.category || "Other";

      categoryMap[category] =
        (categoryMap[category] || 0) + 1;
    }

    return res.status(200).json({
      success: true,
      data: {
        repository: `${owner}/${repo}`,
        period,
        totalCommits: filteredCommits.length,
        activity: Array.from(activityMap.values()),
        categories: Object.entries(categoryMap).map(
          ([name, value]) => ({
            name,
            value,
          })
        ),
        commits: filteredCommits,
      },
    });
  } catch (error) {
    next(error);
  }
}

// GET /api/reports?owner=facebook&repo=react&from=2026-11-01&to=2026-11-30
export async function generateReport(req, res, next) {
  try {
    const { owner, repo, from, to } = req.query;

    if (!owner || !repo || !from || !to) {
      return res.status(400).json({
        success: false,
        message:
          "Repository owner, repository name, from date, and to date are required.",
      });
    }

    const fromDate = new Date(`${from}T00:00:00.000Z`);
    const toDate = new Date(`${to}T23:59:59.999Z`);

    if (
      Number.isNaN(fromDate.getTime()) ||
      Number.isNaN(toDate.getTime()) ||
      fromDate > toDate
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid date range.",
      });
    }

    const [allCommits, pullRequests] = await Promise.all([
      getRepositoryCommits(owner, repo, 1),
      getRepositoryPullRequests(owner, repo, "all", 1),
    ]);

    const commits = allCommits.filter((commit) => {
      if (!commit.date) return false;

      const date = new Date(commit.date);

      return date >= fromDate && date <= toDate;
    });

    const periodPullRequests = pullRequests.filter((pr) => {
      const date = new Date(pr.createdAt);

      return date >= fromDate && date <= toDate;
    });

    const contributors = [
      ...new Set(commits.map((commit) => commit.author_name)),
    ];

    const categories = {};

    for (const commit of commits) {
      const category = commit.category || "Other";

      categories[category] = (categories[category] || 0) + 1;
    }

    const report = {
      repository: `${owner}/${repo}`,
      period: {
        from,
        to,
      },
      generatedAt: new Date().toISOString(),
      metrics: {
        totalCommits: commits.length,
        contributors: contributors.length,
        pullRequests: periodPullRequests.length,
        openPullRequests: periodPullRequests.filter(
          (pr) => pr.status === "Open"
        ).length,
        mergedPullRequests: periodPullRequests.filter(
          (pr) => pr.status === "Merged"
        ).length,
        closedPullRequests: periodPullRequests.filter(
          (pr) => pr.status === "Closed"
        ).length,
      },
      contributors,
      categories: Object.entries(categories).map(
        ([name, count]) => ({
          name,
          count,
        })
      ),
      commits,
      pullRequests: periodPullRequests,
    };

    return res.status(200).json({
      success: true,
      message: "Repository report generated successfully.",
      data: report,
    });
  } catch (error) {
    next(error);
  }
}

// GET /api/settings
export async function getSettings(req, res, next) {
  try {
    const result = await query(
      "SELECT settings, updated_at FROM workspace_settings WHERE id = 1"
    );

    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: "Workspace settings not found.",
      });
    }

    return res.status(200).json({
      success: true,
      data: result.rows[0].settings,
      updatedAt: result.rows[0].updated_at,
    });
  } catch (error) {
    next(error);
  }
}

// PUT /api/settings
export async function updateSettings(req, res, next) {
  try {
    const settings = req.body;

    if (
      !settings ||
      typeof settings !== "object" ||
      Array.isArray(settings)
    ) {
      return res.status(400).json({
        success: false,
        message: "Settings must be a JSON object.",
      });
    }

    const allowedSettings = [
      "workspaceName",
      "displayName",
      "defaultRepository",
      "autoAnalyze",
      "showDemoData",
      "summaryStyle",
      "explanationLevel",
      "includeRisks",
      "includeImpact",
      "theme",
      "compactMode",
      "showAnimations",
    ];

    const cleanedSettings = {};

    for (const key of allowedSettings) {
      if (Object.prototype.hasOwnProperty.call(settings, key)) {
        cleanedSettings[key] = settings[key];
      }
    }

    const result = await query(
      `UPDATE workspace_settings
       SET settings = settings || $1::jsonb,
           updated_at = NOW()
       WHERE id = 1
       RETURNING settings, updated_at`,
      [JSON.stringify(cleanedSettings)]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: "Workspace settings not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Settings updated successfully.",
      data: result.rows[0].settings,
      updatedAt: result.rows[0].updated_at,
    });
  } catch (error) {
    next(error);
  }
}