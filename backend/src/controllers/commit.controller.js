
import {
  getCachedRepositoryForCommit,
  getCommitDetails,
} from "../services/github.service.js";

import {
  generateCommitSummary,
} from "../services/ai.service.js";

export async function getCommitDetailsController(req, res, next) {
  try {
    const { sha } = req.params;

    let { owner, repo } = req.query;

    if (!owner || !repo) {
      const cachedRepository = getCachedRepositoryForCommit(sha);

      if (!cachedRepository) {
        return res.status(400).json({
          success: false,
          message:
            "Repository information is missing. Open the repository commits page first, or provide owner and repo query parameters.",
        });
      }

      owner = cachedRepository.owner;
      repo = cachedRepository.repo;
    }

    const commit = await getCommitDetails(owner, repo, sha);

    return res.status(200).json({
      success: true,
      message: "Commit details retrieved successfully.",
      data: commit,
    });
  } catch (error) {
    next(error);
  }
}

export async function summarizeCommitController(req, res, next) {
  try {
    const { sha } = req.params;

    let { owner, repo } = req.query;

    if (!owner || !repo) {
      const cachedRepository = getCachedRepositoryForCommit(sha);

      if (!cachedRepository) {
        return res.status(400).json({
          success: false,
          message:
            "Repository information is missing. Load the repository commits first.",
        });
      }

      owner = cachedRepository.owner;
      repo = cachedRepository.repo;
    }

    const commit = await getCommitDetails(owner, repo, sha);

    // Avoid sending an excessively large diff to the AI service.
    const limitedCommit = {
      ...commit,
      diff: (commit.diff || []).slice(0, 250),
      files: (commit.files || []).slice(0, 50),
    };

    const summary = await generateCommitSummary(limitedCommit);

    return res.status(200).json({
      success: true,
      message: "AI commit summary generated successfully.",
      data: summary,
    });
  } catch (error) {
    next(error);
  }
}
