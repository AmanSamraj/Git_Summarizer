
import {
  analyzeRepository,
  getRepositoryCommits,
} from "../services/github.service.js";

export async function analyzeRepositoryController(req, res, next) {
  try {
    const { url } = req.body;

    if (!url) {
      return res.status(400).json({
        success: false,
        message: "Repository URL is required.",
      });
    }

    const repository = await analyzeRepository(url);

    return res.status(200).json({
      success: true,
      message: "Repository analyzed successfully.",
      data: repository,
    });
  } catch (error) {
    next(error);
  }
}

export async function getRepositoryCommitsController(req, res, next) {
  try {
    const { owner, repo } = req.params;
    const { page = 1 } = req.query;

    const commits = await getRepositoryCommits(owner, repo, page);

    return res.status(200).json({
      success: true,
      message: "Commits retrieved successfully.",
      data: {
        owner,
        repo,
        commits,
        page: Number(page),
        count: commits.length,
      },
    });
  } catch (error) {
    next(error);
  }
}
