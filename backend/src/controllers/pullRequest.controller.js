import {
  getRepositoryPullRequests,
} from "../services/github.service.js";

// GET /api/pull-requests/:owner/:repo
export async function getPullRequests(req, res, next) {
  try {
    const { owner, repo } = req.params;

    const state = req.query.state || "all";
    const page = req.query.page || 1;

    const pullRequests = await getRepositoryPullRequests(
      owner,
      repo,
      state,
      page
    );

    return res.status(200).json({
      success: true,
      message: "Pull requests retrieved successfully.",
      data: {
        repository: `${owner}/${repo}`,
        state,
        count: pullRequests.length,
        pullRequests,
      },
    });
  } catch (error) {
    next(error);
  }
}