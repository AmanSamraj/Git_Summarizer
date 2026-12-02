
const GITHUB_API_URL = "https://api.github.com";

// We remember which repository each commit belongs to.
// This helps the existing frontend load commit details by SHA.
const commitRepositoryCache = new Map();

async function githubRequest(endpoint) {
  const response = await fetch(`${GITHUB_API_URL}${endpoint}`, {
    method: "GET",
    headers: {
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "GitSummarizer-App",
    },
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error("GitHub repository or commit was not found.");
    }

    if (response.status === 403 || response.status === 429) {
      throw new Error(
        "GitHub API rate limit reached. Please wait and try again."
      );
    }

    throw new Error(
      data.message || "Unable to retrieve information from GitHub."
    );
  }

  return data;
}

export function validateRepository(owner, repo) {
  if (!owner || !repo) {
    throw new Error("Repository owner and name are required.");
  }

  const validName = /^[a-zA-Z0-9_.-]+$/;

  if (!validName.test(owner) || !validName.test(repo)) {
    throw new Error("Invalid GitHub repository owner or name.");
  }

  return {
    owner,
    repo: repo.replace(/\.git$/, ""),
  };
}

export function parseGitHubUrl(repositoryUrl) {
  if (!repositoryUrl || typeof repositoryUrl !== "string") {
    throw new Error("Please provide a GitHub repository URL.");
  }

  let parsedUrl;

  try {
    parsedUrl = new URL(repositoryUrl.trim());
  } catch {
    throw new Error("Please enter a valid GitHub repository URL.");
  }

  if (
    parsedUrl.hostname !== "github.com" ||
    !["https:", "http:"].includes(parsedUrl.protocol)
  ) {
    throw new Error("Only GitHub repository URLs are supported.");
  }

  const parts = parsedUrl.pathname.split("/").filter(Boolean);

  if (parts.length < 2) {
    throw new Error(
      "The URL must contain both the repository owner and repository name."
    );
  }

  return validateRepository(parts[0], parts[1]);
}

export async function getRepository(owner, repo) {
  const validRepository = validateRepository(owner, repo);

  const data = await githubRequest(
    `/repos/${encodeURIComponent(validRepository.owner)}/${encodeURIComponent(validRepository.repo)}`
  );

  return data;
}

export async function analyzeRepository(repositoryUrl) {
  const { owner, repo } = parseGitHubUrl(repositoryUrl);

  const repository = await getRepository(owner, repo);

  return {
    id: repository.id,
    name: repository.name,
    full_name: repository.full_name,
    owner: repository.owner.login,
    description: repository.description,
    url: repository.html_url,
    html_url: repository.html_url,
    stars: repository.stargazers_count,
    stargazers_count: repository.stargazers_count,
    forks: repository.forks_count,
    forks_count: repository.forks_count,
    issues: repository.open_issues_count,
    open_issues_count: repository.open_issues_count,
    language: repository.language,
    default_branch: repository.default_branch,
    created_at: repository.created_at,
    updated_at: repository.updated_at,
    pushed_at: repository.pushed_at,
    visibility: repository.visibility,
  };
}

function getCommitCategory(message = "") {
  const text = message.toLowerCase();

  if (text.startsWith("feat") || text.includes("feature")) {
    return "Feature";
  }

  if (text.startsWith("fix") || text.includes("bug")) {
    return "Fix";
  }

  if (text.startsWith("docs")) {
    return "Docs";
  }

  if (text.startsWith("refactor")) {
    return "Refactor";
  }

  if (text.startsWith("style")) {
    return "UI";
  }

  if (text.startsWith("test")) {
    return "Test";
  }

  if (text.startsWith("chore")) {
    return "Maintenance";
  }

  return "Other";
}

export async function getRepositoryCommits(owner, repo, page = 1) {
  const validRepository = validateRepository(owner, repo);

  const safePage = Math.max(1, Number(page) || 1);

  const commits = await githubRequest(
    `/repos/${encodeURIComponent(validRepository.owner)}/${encodeURIComponent(validRepository.repo)}/commits?per_page=30&page=${safePage}`
  );

  const normalizedCommits = commits.map((item) => {
    commitRepositoryCache.set(item.sha, validRepository);

    return {
      sha: item.sha,
      message: item.commit.message,
      author_name:
        item.author?.login ||
        item.commit.author?.name ||
        "Unknown",
      author_email: item.commit.author?.email || "",
      date:
        item.commit.author?.date ||
        item.commit.committer?.date ||
        null,
      category: getCommitCategory(item.commit.message),
      additions: 0,
      deletions: 0,
      html_url: item.html_url,
    };
  });

  return normalizedCommits;
}

export function getCachedRepositoryForCommit(sha) {
  return commitRepositoryCache.get(sha) || null;
}

export async function getCommitDetails(owner, repo, sha) {
  const validRepository = validateRepository(owner, repo);

  if (!sha || typeof sha !== "string") {
    throw new Error("A valid commit SHA is required.");
  }

  const commit = await githubRequest(
    `/repos/${encodeURIComponent(validRepository.owner)}/${encodeURIComponent(validRepository.repo)}/commits/${encodeURIComponent(sha)}`
  );

  commitRepositoryCache.set(sha, validRepository);

  const files = (commit.files || []).map((file) => ({
    name: file.filename,
    filename: file.filename,
    status: file.status,
    additions: file.additions || 0,
    deletions: file.deletions || 0,
    changes: file.changes || 0,
  }));

  const diff = [];

  for (const file of commit.files || []) {
    if (!file.patch) continue;

    for (const line of file.patch.split("\n")) {
      let type = "context";

      if (line.startsWith("+") && !line.startsWith("+++")) {
        type = "added";
      } else if (line.startsWith("-") && !line.startsWith("---")) {
        type = "removed";
      }

      diff.push({
        type,
        text: line,
        file: file.filename,
      });
    }
  }

  return {
    sha: commit.sha,
    message: commit.commit.message,
    author: {
      name:
        commit.author?.login ||
        commit.commit.author?.name ||
        "Unknown",
      email: commit.commit.author?.email || "",
    },
    author_name:
      commit.author?.login ||
      commit.commit.author?.name ||
      "Unknown",
    author_email: commit.commit.author?.email || "",
    date:
      commit.commit.author?.date ||
      commit.commit.committer?.date ||
      null,
    category: getCommitCategory(commit.commit.message),
    additions: commit.stats?.additions || 0,
    deletions: commit.stats?.deletions || 0,
    filesChanged: files.length,
    files,
    diff,
    html_url: commit.html_url,
  };
}

export async function getRepositoryReadme(owner, repo) {
  const validRepository = validateRepository(owner, repo);

  try {
    const data = await githubRequest(
      `/repos/${encodeURIComponent(validRepository.owner)}/${encodeURIComponent(validRepository.repo)}/readme`
    );

    if (!data.content) {
      return "";
    }

    return Buffer.from(data.content, "base64").toString("utf-8");
  } catch (error) {
    if (
      error.message.includes("not found") ||
      error.message.includes("404")
    ) {
      return "";
    }

    throw error;
  }
}
export async function getRepositoryPullRequests(
  owner,
  repo,
  state = "all",
  page = 1
) {
  const validRepository = validateRepository(owner, repo);

  const allowedStates = ["open", "closed", "all"];

  if (!allowedStates.includes(state)) {
    throw new Error("Pull request state must be open, closed, or all.");
  }

  const safePage = Math.max(1, Number(page) || 1);

  const pullRequests = await githubRequest(
    `/repos/${encodeURIComponent(validRepository.owner)}/${encodeURIComponent(validRepository.repo)}/pulls?state=${state}&per_page=30&page=${safePage}&sort=updated&direction=desc`
  );

  return pullRequests.map((item) => {
    let status = "Open";

    if (item.merged_at) {
      status = "Merged";
    } else if (item.state === "closed") {
      status = "Closed";
    }

    return {
      id: item.id,
      number: item.number,
      title: item.title,
      body: item.body || "",
      author: item.user?.login || "Unknown",
      authorAvatar: item.user?.avatar_url || null,
      status,
      state: item.state,
      branch: item.head?.ref || "",
      base: item.base?.ref || "",
      createdAt: item.created_at,
      updatedAt: item.updated_at,
      closedAt: item.closed_at,
      mergedAt: item.merged_at,
      htmlUrl: item.html_url,
      labels: (item.labels || []).map((label) => label.name),
    };
  });
}