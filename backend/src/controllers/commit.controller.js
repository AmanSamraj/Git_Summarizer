
import {
  getCachedRepositoryForCommit,
  getCommitDetails,
} from "../services/github.service.js";

export async function getCommitDetailsController(req, res, next) {
  try {
    const { sha } = req.params;

    let { owner, repo } = req.query;

    // The current frontend sends only the commit SHA.
    // We use the repository remembered when its commit list was loaded.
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
