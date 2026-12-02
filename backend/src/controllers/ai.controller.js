
import {
  generateProjectSummary,
  generateMultipleCommitSummary,
  generateReleaseNotes,
} from "../services/ai.service.js";

import {
  analyzeRepository,
  parseGitHubUrl,
  getRepositoryReadme,
} from "../services/github.service.js";

export async function projectSummaryController(req, res, next) {
  try {
    const { url } = req.body;

    if (!url) {
      return res.status(400).json({
        success: false,
        message: "GitHub repository URL is required.",
      });
    }

    const repository = await analyzeRepository(url);
    const { owner, repo } = parseGitHubUrl(url);

    const readme = await getRepositoryReadme(owner, repo);

    const summary = await generateProjectSummary(
      repository,
      readme.slice(0, 12000)
    );

    return res.status(200).json({
      success: true,
      message: "Project summary generated successfully.",
      data: {
        repository,
        summary,
      },
    });
  } catch (error) {
    next(error);
  }
}

export async function multipleCommitSummaryController(req, res, next) {
  try {
    const { commits } = req.body;

    if (!Array.isArray(commits) || commits.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please provide at least one commit.",
      });
    }

    if (commits.length > 30) {
      return res.status(400).json({
        success: false,
        message: "A maximum of 30 commits can be summarized at once.",
      });
    }

    const summary = await generateMultipleCommitSummary(commits);

    return res.status(200).json({
      success: true,
      message: "Commit summary generated successfully.",
      data: summary,
    });
  } catch (error) {
    next(error);
  }
}

export async function releaseNotesController(req, res, next) {
  try {
    const { commits, version } = req.body;

    if (!Array.isArray(commits) || commits.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please provide commits to generate release notes.",
      });
    }

    if (commits.length > 30) {
      return res.status(400).json({
        success: false,
        message: "A maximum of 30 commits can be used for release notes.",
      });
    }

    const releaseNotes = await generateReleaseNotes(
      commits,
      version
    );

    return res.status(200).json({
      success: true,
      message: "Release notes generated successfully.",
      data: releaseNotes,
    });
  } catch (error) {
    next(error);
  }
}
