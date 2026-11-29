
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  GitCommitHorizontal,
  Search,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock3,
  UserRound,
  ExternalLink,
  RefreshCw,
} from "lucide-react";

import Button from "../components/ui/Button";
import api from "../services/api";

// --------------------------------------------------
// DEMO DATA
// Used until the backend commits endpoint is connected.
// --------------------------------------------------

const demoCommits = [
  {
    sha: "a82c1f0d921a",
    message: "fix: resolve authentication issue",
    author: "Aman Samraj",
    email: "aman@example.com",
    date: "2026-11-23T05:40:00Z",
    category: "Fix",
    additions: 32,
    deletions: 12,
  },
  {
    sha: "b41d9e3c87ab",
    message: "feat: add repository analysis endpoint",
    author: "Rahul Kumar",
    email: "rahul@example.com",
    date: "2026-11-22T14:30:00Z",
    category: "Feature",
    additions: 146,
    deletions: 21,
  },
  {
    sha: "c09a7b2f11cd",
    message: "refactor: improve API response handling",
    author: "Priya Sharma",
    email: "priya@example.com",
    date: "2026-11-22T10:15:00Z",
    category: "Refactor",
    additions: 64,
    deletions: 48,
  },
  {
    sha: "d71f4a8e53bc",
    message: "docs: update project installation guide",
    author: "Aman Samraj",
    email: "aman@example.com",
    date: "2026-11-21T16:00:00Z",
    category: "Docs",
    additions: 18,
    deletions: 3,
  },
  {
    sha: "e63c2b9a1fd4",
    message: "feat: introduce commit summary component",
    author: "Rahul Kumar",
    email: "rahul@example.com",
    date: "2026-11-21T11:25:00Z",
    category: "Feature",
    additions: 215,
    deletions: 8,
  },
  {
    sha: "f12a9c8d65ef",
    message: "fix: handle empty repository response",
    author: "Priya Sharma",
    email: "priya@example.com",
    date: "2026-11-20T09:10:00Z",
    category: "Fix",
    additions: 25,
    deletions: 10,
  },
  {
    sha: "71c5e9d3a2b4",
    message: "style: refine dashboard spacing",
    author: "Aman Samraj",
    email: "aman@example.com",
    date: "2026-11-19T18:45:00Z",
    category: "UI",
    additions: 42,
    deletions: 30,
  },
  {
    sha: "84bd1f0a7c33",
    message: "chore: update project dependencies",
    author: "Rahul Kumar",
    email: "rahul@example.com",
    date: "2026-11-19T13:00:00Z",
    category: "Chore",
    additions: 7,
    deletions: 5,
  },
  {
    sha: "92a1e6c4d8f7",
    message: "feat: add contributor activity tracking",
    author: "Priya Sharma",
    email: "priya@example.com",
    date: "2026-11-18T15:20:00Z",
    category: "Feature",
    additions: 98,
    deletions: 14,
  },
  {
    sha: "ab37d9f1c5e8",
    message: "fix: correct pagination calculation",
    author: "Aman Samraj",
    email: "aman@example.com",
    date: "2026-11-18T09:00:00Z",
    category: "Fix",
    additions: 15,
    deletions: 9,
  },
  {
    sha: "bc19f7d4a3e2",
    message: "refactor: separate repository service logic",
    author: "Rahul Kumar",
    email: "rahul@example.com",
    date: "2026-11-17T12:30:00Z",
    category: "Refactor",
    additions: 85,
    deletions: 60,
  },
  {
    sha: "cd27e4a9b6f1",
    message: "docs: add API usage examples",
    author: "Priya Sharma",
    email: "priya@example.com",
    date: "2026-11-16T10:00:00Z",
    category: "Docs",
    additions: 54,
    deletions: 0,
  },
];

const categoryStyles = {
  Feature: "bg-[#DCE7DC] text-[#365841]",
  Fix: "bg-[#F5E3D7] text-[#9A563E]",
  Refactor: "bg-[#E5E8ED] text-[#586A80]",
  Docs: "bg-[#F3E8C9] text-[#8C6A28]",
  UI: "bg-[#E9E2F0] text-[#755B8A]",
  Chore: "bg-[#E8E8E3] text-[#6C716B]",
};

function formatDate(date) {
  if (!date) return "Unknown date";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "Unknown date";

  return parsed.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function getInitials(name = "Unknown") {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function normalizeCommit(commit) {
  const author = commit.author || {};

  return {
    sha: commit.sha || commit.commit?.sha || "",
    message: commit.message || commit.commit?.message || "No commit message",
    author:
      commit.author_name ||
      author.name ||
      commit.commit?.author?.name ||
      "Unknown",
    email: commit.author_email || commit.commit?.author?.email || "",
    date:
      commit.date ||
      commit.commit?.author?.date ||
      commit.commit?.committer?.date ||
      null,
    category: commit.category || "Other",
    additions: commit.additions ?? 0,
    deletions: commit.deletions ?? 0,
  };
}

// --------------------------------------------------
// PAGE
// --------------------------------------------------

export default function Commits() {
  const navigate = useNavigate();

  const [repository, setRepository] = useState({
    owner: "facebook",
    name: "react",
  });

  const [commits, setCommits] = useState(demoCommits);
  const [search, setSearch] = useState("");
  const [authorFilter, setAuthorFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState("newest");
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [demoMode, setDemoMode] = useState(true);
  const [error, setError] = useState("");

  const itemsPerPage = 8;

  // --------------------------------------------------
  // Fetch commits from backend
  // --------------------------------------------------

  async function loadCommits(owner, repo) {
    setLoading(true);
    setError("");

    try {
      const response = await api.get(
        `/api/repositories/${owner}/${repo}/commits`
      );

      const payload = response.data?.data ?? response.data;
      const rawCommits = Array.isArray(payload)
        ? payload
        : payload.commits || [];

      setCommits(rawCommits.map(normalizeCommit));
      setDemoMode(false);
    } catch (err) {
      setCommits(demoCommits);
      setDemoMode(true);
      setError(
        "Backend unavailable. Showing sample commit data instead."
      );
    } finally {
      setLoading(false);
    }
  }

  // --------------------------------------------------
  // Filtering and searching
  // --------------------------------------------------

  const authors = useMemo(() => {
    return [...new Set(commits.map((commit) => commit.author))];
  }, [commits]);

  const filteredCommits = useMemo(() => {
    let result = [...commits];

    if (search.trim()) {
      const query = search.toLowerCase();

      result = result.filter(
        (commit) =>
          commit.message.toLowerCase().includes(query) ||
          commit.sha.toLowerCase().includes(query) ||
          commit.author.toLowerCase().includes(query)
      );
    }

    if (authorFilter !== "all") {
      result = result.filter((commit) => commit.author === authorFilter);
    }

    if (categoryFilter !== "all") {
      result = result.filter(
        (commit) => commit.category === categoryFilter
      );
    }

    result.sort((a, b) => {
      const timeA = new Date(a.date || 0).getTime();
      const timeB = new Date(b.date || 0).getTime();

      return sortOrder === "newest" ? timeB - timeA : timeA - timeB;
    });

    return result;
  }, [commits, search, authorFilter, categoryFilter, sortOrder]);

  // --------------------------------------------------
  // Pagination
  // --------------------------------------------------

  const totalPages = Math.max(
    1,
    Math.ceil(filteredCommits.length / itemsPerPage)
  );

  const safePage = Math.min(currentPage, totalPages);

  const paginatedCommits = filteredCommits.slice(
    (safePage - 1) * itemsPerPage,
    safePage * itemsPerPage
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [search, authorFilter, categoryFilter, repository]);

  // --------------------------------------------------
  // UI
  // --------------------------------------------------

  return (
    <div className="space-y-7">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-medium uppercase tracking-wider text-[#92958E]">
            Version history
          </p>

          <h1 className="text-2xl font-semibold tracking-tight text-[#202824] md:text-[30px]">
            Commits
          </h1>

          <p className="mt-2 text-sm text-[#777B75]">
            Browse changes and understand how your repository evolves.
          </p>
        </div>

        <Button
          variant="outline"
          onClick={() => loadCommits(repository.owner, repository.name)}
          disabled={loading}
        >
          <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
          Refresh
        </Button>
      </div>

      {/* Repository context */}
      <div className="flex flex-wrap items-center justify-between gap-3 border border-[#E4E2DA] bg-white p-4">
        <div className="flex items-center gap-3">
          <GitCommitHorizontal size={19} className="text-[#527A62]" />

          <div>
            <p className="text-xs text-[#92958E]">Selected repository</p>
            <p className="mt-0.5 font-mono text-sm font-medium text-[#202824]">
              {repository.owner}/{repository.name}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {demoMode && (
            <span className="border border-[#E7D7B1] bg-[#F7F0DF] px-2 py-1 text-[10px] font-medium text-[#8C6A28]">
              Sample data
            </span>
          )}

          <a
            href={`https://github.com/${repository.owner}/${repository.name}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#527A62] hover:text-[#3F634C]"
          >
            GitHub
            <ExternalLink size={13} />
          </a>
        </div>
      </div>

      {/* Error / demo notice */}
      {error && (
        <div className="border border-[#E7D7B1] bg-[#F7F0DF] px-4 py-3 text-xs text-[#8C6A28]">
          {error}
        </div>
      )}

      {/* Filter bar */}
      <div className="border border-[#E4E2DA] bg-white p-4">
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-[1fr_180px_180px_160px]">
          {/* Search */}
          <div className="flex items-center gap-2 border border-[#E4E2DA] bg-[#FAF9F6] px-3">
            <Search size={15} className="shrink-0 text-[#92958E]" />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search commit message, hash, author..."
              className="w-full bg-transparent py-2.5 text-sm text-[#202824] outline-none placeholder:text-[#A0A39C]"
            />
          </div>

          {/* Author */}
          <div className="relative">
            <select
              value={authorFilter}
              onChange={(e) => setAuthorFilter(e.target.value)}
              className="w-full appearance-none border border-[#E4E2DA] bg-[#FAF9F6] px-3 py-2.5 pr-8 text-sm text-[#555D55] outline-none focus:border-[#527A62]"
            >
              <option value="all">All authors</option>
              {authors.map((author) => (
                <option key={author} value={author}>
                  {author}
                </option>
              ))}
            </select>

            <ChevronDown
              size={14}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#92958E]"
            />
          </div>

          {/* Category */}
          <div className="relative">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full appearance-none border border-[#E4E2DA] bg-[#FAF9F6] px-3 py-2.5 pr-8 text-sm text-[#555D55] outline-none focus:border-[#527A62]"
            >
              <option value="all">All categories</option>
              <option value="Feature">Feature</option>
              <option value="Fix">Fix</option>
              <option value="Refactor">Refactor</option>
              <option value="Docs">Docs</option>
              <option value="UI">UI</option>
              <option value="Chore">Chore</option>
              <option value="Other">Other</option>
            </select>

            <ChevronDown
              size={14}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#92958E]"
            />
          </div>

          {/* Sort */}
          <div className="relative">
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="w-full appearance-none border border-[#E4E2DA] bg-[#FAF9F6] px-3 py-2.5 pr-8 text-sm text-[#555D55] outline-none focus:border-[#527A62]"
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
            </select>

            <ChevronDown
              size={14}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#92958E]"
            />
          </div>
        </div>

        {/* Filter summary */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs text-[#92958E]">
            Showing {filteredCommits.length} commits
          </p>

          {(search || authorFilter !== "all" || categoryFilter !== "all") && (
            <button
              onClick={() => {
                setSearch("");
                setAuthorFilter("all");
                setCategoryFilter("all");
              }}
              className="text-xs font-medium text-[#527A62] hover:text-[#3F634C]"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Commit list */}
      <section className="border border-[#E4E2DA] bg-white">
        <div className="flex items-center justify-between border-b border-[#E4E2DA] px-5 py-4">
          <h2 className="text-sm font-semibold text-[#202824]">
            Commit history
          </h2>

          <span className="text-xs text-[#92958E]">
            {filteredCommits.length} results
          </span>
        </div>

        {loading ? (
          <div className="py-16 text-center text-sm text-[#777B75]">
            Loading commits...
          </div>
        ) : paginatedCommits.length === 0 ? (
          <div className="py-16 text-center">
            <Search size={22} className="mx-auto text-[#92958E]" />

            <p className="mt-3 text-sm font-medium text-[#202824]">
              No commits found
            </p>

            <p className="mt-1 text-xs text-[#92958E]">
              Try changing your search or filters.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[#EAE8E1]">
            {paginatedCommits.map((commit) => (
              <CommitRow
                key={commit.sha}
                commit={commit}
                onClick={() => navigate(`/commits/${commit.sha}`)}
              />
            ))}
          </div>
        )}
      </section>

      {/* Pagination */}
      {filteredCommits.length > itemsPerPage && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-[#92958E]">
            Page {safePage} of {totalPages}
          </p>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={safePage <= 1}
              onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
            >
              <ChevronLeft size={14} />
              Previous
            </Button>

            <Button
              variant="outline"
              size="sm"
              disabled={safePage >= totalPages}
              onClick={() =>
                setCurrentPage((page) => Math.min(totalPages, page + 1))
              }
            >
              Next
              <ChevronRight size={14} />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

// --------------------------------------------------
// COMMIT ROW
// --------------------------------------------------

function CommitRow({ commit, onClick }) {
  return (
    <button
      onClick={onClick}
      className="group flex w-full items-start gap-3 px-5 py-4 text-left transition-colors hover:bg-[#FAF9F6]"
    >
      {/* Avatar */}
      <div className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#DCE7DC] text-[11px] font-semibold text-[#365841]">
        {getInitials(commit.author)}
      </div>

      {/* Commit content */}
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium leading-5 text-[#202824] group-hover:text-[#527A62]">
          {commit.message.split("\n")[0]}
        </p>

        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#92958E]">
          <span className="inline-flex items-center gap-1">
            <UserRound size={12} />
            {commit.author}
          </span>

          <span className="inline-flex items-center gap-1">
            <Clock3 size={12} />
            {formatDate(commit.date)}
          </span>
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-2">
          <span className="border border-[#E4E2DA] bg-[#FAF9F6] px-2 py-1 font-mono text-[10px] text-[#777B75]">
            {commit.sha.substring(0, 7)}
          </span>

          <span
            className={`px-2 py-1 text-[10px] font-medium ${
              categoryStyles[commit.category] ||
              "bg-[#E8E8E3] text-[#6C716B]"
            }`}
          >
            {commit.category}
          </span>

          <span className="text-[11px] text-[#527A62]">
            +{commit.additions}
          </span>

          <span className="text-[11px] text-[#C66A5C]">
            -{commit.deletions}
          </span>
        </div>
      </div>

      {/* Commit hash */}
      <span className="hidden shrink-0 font-mono text-xs text-[#92958E] md:block">
        {commit.sha.substring(0, 7)}
      </span>
    </button>
  );
}
