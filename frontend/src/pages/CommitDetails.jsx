import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  GitCommitHorizontal,
  UserRound,
  CalendarDays,
  FileCode2,
  Sparkles,
  RefreshCw,
  AlertTriangle,
  CheckCircle2,
  Plus,
  Minus,
  ExternalLink,
} from "lucide-react";
import Button from "../components/ui/Button";
import api from "../services/api";

const demoCommit = {
  sha: "a82f91c7b43e",
  message: "feat: add user authentication and login flow",
  author: "Aman Samraj",
  email: "aman@example.com",
  date: "2026-11-26T10:30:00Z",
  category: "Feature",
  additions: 86,
  deletions: 12,
  filesChanged: 3,
};

const demoSummary = {
  summary:
    "This commit introduces a basic authentication system. Users can now log in using their credentials. The changes also improve validation and error handling.",
  changes: [
    "Added a login form for user authentication.",
    "Added validation for email and password fields.",
    "Added a function to handle login requests.",
    "Improved error handling for invalid credentials.",
  ],
  category: "Feature",
  impact:
    "Users can now log in to the application. This creates the foundation for protected pages and user-specific functionality.",
  risks: ["Authentication security should be verified before production."],
};

const demoFiles = [
  {
    name: "src/components/Login.jsx",
    status: "modified",
    additions: 48,
    deletions: 8,
  },
  {
    name: "src/services/auth.js",
    status: "added",
    additions: 28,
    deletions: 0,
  },
  {
    name: "src/App.jsx",
    status: "modified",
    additions: 10,
    deletions: 4,
  },
];

const demoDiff = [
  { type: "context", text: "import React from 'react';" },
  { type: "context", text: "" },
  { type: "added", text: "export async function loginUser(email, password) {" },
  { type: "added", text: "  const response = await fetch('/api/login', {" },
  { type: "added", text: "    method: 'POST'," },
  { type: "added", text: "    headers: { 'Content-Type': 'application/json' }," },
  { type: "added", text: "    body: JSON.stringify({ email, password })," },
  { type: "added", text: "  });" },
  { type: "added", text: "  return response.json();" },
  { type: "added", text: "}" },
  { type: "context", text: "" },
  { type: "removed", text: "// Old placeholder login function" },
  { type: "removed", text: "function loginUser() {" },
  { type: "removed", text: "  return true;" },
  { type: "removed", text: "}" },
];

function formatDate(date) {
  if (!date) return "Date unavailable";

  return new Date(date).toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function shortHash(sha = "") {
  return sha.slice(0, 7);
}

function Stat({ label, value, icon: Icon }) {
  return (
    <div className="border border-[#E4E2DA] bg-white p-4">
      <div className="flex items-center gap-2 text-xs text-[#777B75]">
        {Icon && <Icon size={14} />}
        {label}
      </div>
      <p className="mt-2 text-lg font-semibold text-[#202824]">{value}</p>
    </div>
  );
}

function DiffLine({ line, index }) {
  const isAdded = line.type === "added";
  const isRemoved = line.type === "removed";

  return (
    <div
      className={`flex min-w-max font-mono text-xs ${
        isAdded
          ? "bg-[#EAF4E8] text-[#315C3B]"
          : isRemoved
          ? "bg-[#FBECE9] text-[#9B4940]"
          : "bg-white text-[#555B55]"
      }`}
    >
      <span className="w-8 select-none border-r border-[#E4E2DA] px-2 py-1 text-right text-[#92958E]">
        {index + 1}
      </span>

      <span className="w-6 select-none px-2 py-1 text-center">
        {isAdded ? "+" : isRemoved ? "-" : " "}
      </span>

      <span className="whitespace-pre px-2 py-1">{line.text || " "}</span>
    </div>
  );
}

export default function CommitDetails() {
  const { sha } = useParams();
  const navigate = useNavigate();

  const [commit, setCommit] = useState(demoCommit);
  const [summary, setSummary] = useState(demoSummary);
  const [files, setFiles] = useState(demoFiles);
  const [diff, setDiff] = useState(demoDiff);

  const [loading, setLoading] = useState(true);
  const [summarizing, setSummarizing] = useState(false);
  const [demoMode, setDemoMode] = useState(false);
  const [error, setError] = useState("");

  // Load commit details
  useEffect(() => {
    let active = true;

    async function loadCommit() {
      setLoading(true);
      setError("");

      try {
        const response = await api.get(`/api/commits/${sha}`);
        const data = response.data?.data || response.data;

        if (!active) return;

        setCommit({
          ...demoCommit,
          ...data,
          sha: data.sha || sha,
          message:
            data.message ||
            data.commit?.message ||
            demoCommit.message,
          author:
            data.author?.name ||
            data.commit?.author?.name ||
            data.author ||
            demoCommit.author,
          date:
            data.date ||
            data.commit?.author?.date ||
            demoCommit.date,
        });

        if (data.files) setFiles(data.files);
        if (data.diff) setDiff(data.diff);
        if (data.summary) setSummary(data.summary);

        setDemoMode(false);
      } catch {
        if (!active) return;

        setCommit({ ...demoCommit, sha: sha || demoCommit.sha });
        setSummary(demoSummary);
        setFiles(demoFiles);
        setDiff(demoDiff);
        setDemoMode(true);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadCommit();

    return () => {
      active = false;
    };
  }, [sha]);

  // Generate AI summary
  const handleSummarize = async () => {
    setSummarizing(true);
    setError("");

    try {
      const response = await api.post(`/api/commits/${sha}/summarize`);
      const result = response.data?.data || response.data;

      setSummary(result);
      setDemoMode(false);
    } catch (err) {
      setError(
        err.message || "Unable to generate summary. Please try again."
      );
    } finally {
      setSummarizing(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="text-center">
          <RefreshCw
            size={24}
            className="mx-auto animate-spin text-[#527A62]"
          />
          <p className="mt-3 text-sm text-[#777B75]">
            Loading commit details...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <button
          onClick={() => navigate("/commits")}
          className="mb-4 inline-flex items-center gap-2 text-sm text-[#777B75] transition hover:text-[#527A62]"
        >
          <ArrowLeft size={15} />
          Back to commits
        </button>

        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#777B75]">
              <GitCommitHorizontal size={15} />
              Commit Details
            </div>

            <h1 className="mt-2 max-w-3xl text-xl font-semibold leading-7 text-[#202824] md:text-2xl">
              {commit.message}
            </h1>

            <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-[#777B75]">
              <span className="inline-flex items-center gap-1.5">
                <UserRound size={14} />
                {commit.author}
              </span>

              <span className="inline-flex items-center gap-1.5">
                <CalendarDays size={14} />
                {formatDate(commit.date)}
              </span>

              <span className="border border-[#E4E2DA] bg-white px-2 py-1 font-mono">
                {shortHash(commit.sha)}
              </span>
            </div>
          </div>

          <Button
            onClick={handleSummarize}
            loading={summarizing}
            disabled={summarizing}
          >
            <Sparkles size={15} />
            Regenerate Summary
          </Button>
        </div>
      </div>

      {/* Demo notice */}
      {demoMode && (
        <div className="flex items-start gap-2 border border-[#E6B86A]/50 bg-[#FFF6E5] p-3 text-xs text-[#785B2B]">
          <AlertTriangle size={15} className="mt-0.5 shrink-0" />
          <p>
            Demo mode: Backend commit details are unavailable. The data shown
            below is sample data, not actual information for this commit.
          </p>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="border border-[#C66A5C]/30 bg-[#FBECE9] p-3 text-sm text-[#9B4940]">
          {error}
        </div>
      )}

      {/* Statistics */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <Stat label="Files changed" value={commit.filesChanged || files.length} icon={FileCode2} />
        <Stat label="Additions" value={`+${commit.additions ?? 86}`} icon={Plus} />
        <Stat label="Deletions" value={`-${commit.deletions ?? 12}`} icon={Minus} />
        <Stat label="Category" value={commit.category || "Feature"} icon={GitCommitHorizontal} />
      </div>

      {/* AI Summary */}
      <section className="border border-[#E4E2DA] bg-white">
        <div className="flex items-center gap-2 border-b border-[#E4E2DA] px-5 py-4">
          <div className="flex h-8 w-8 items-center justify-center bg-[#DCE7DC] text-[#527A62]">
            <Sparkles size={16} />
          </div>

          <div>
            <h2 className="text-sm font-semibold text-[#202824]">
              AI Commit Summary
            </h2>
            <p className="text-xs text-[#777B75]">
              Understand this commit without reading all the code
            </p>
          </div>
        </div>

        <div className="p-5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#777B75]">
            Overview
          </h3>

          <p className="mt-2 text-sm leading-6 text-[#353B36]">
            {summary?.summary || "No summary available yet."}
          </p>

          <div className="mt-6">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#777B75]">
              What changed?
            </h3>

            <ul className="mt-3 space-y-2">
              {(summary?.changes || []).map((change, index) => (
                <li key={index} className="flex items-start gap-2 text-sm text-[#353B36]">
                  <CheckCircle2
                    size={15}
                    className="mt-0.5 shrink-0 text-[#527A62]"
                  />
                  {typeof change === "string" ? change : change.description || JSON.stringify(change)}
                </li>
              ))}
            </ul>
          </div>

          {summary?.impact && (
            <div className="mt-6 border-l-2 border-[#527A62] bg-[#F5F3EE] p-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#527A62]">
                Impact
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#353B36]">
                {summary.impact}
              </p>
            </div>
          )}

          {summary?.risks?.length > 0 && (
            <div className="mt-5">
              <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B66B42]">
                <AlertTriangle size={14} />
                Risks & Considerations
              </h3>

              <ul className="mt-2 space-y-2">
                {summary.risks.map((risk, index) => (
                  <li key={index} className="text-sm text-[#777B75]">
                    • {typeof risk === "string" ? risk : risk.description || JSON.stringify(risk)}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* Changed Files */}
      <section className="border border-[#E4E2DA] bg-white">
        <div className="flex items-center justify-between border-b border-[#E4E2DA] px-5 py-4">
          <div>
            <h2 className="text-sm font-semibold text-[#202824]">
              Changed Files
            </h2>
            <p className="mt-1 text-xs text-[#777B75]">
              {files.length} files modified in this commit
            </p>
          </div>
        </div>

        <div className="divide-y divide-[#E4E2DA]">
          {files.map((file, index) => (
            <div
              key={file.name || file.filename || index}
              className="flex flex-wrap items-center justify-between gap-3 px-5 py-3"
            >
              <div className="flex min-w-0 items-center gap-2">
                <FileCode2 size={15} className="shrink-0 text-[#777B75]" />
                <span className="truncate font-mono text-xs text-[#353B36]">
                  {file.name || file.filename}
                </span>
              </div>

              <div className="flex items-center gap-3 text-xs">
                <span className="text-[#527A62]">+{file.additions ?? 0}</span>
                <span className="text-[#C66A5C]">-{file.deletions ?? 0}</span>
                <span className="border border-[#E4E2DA] px-2 py-0.5 text-[#777B75]">
                  {file.status || "modified"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Code Diff */}
      <section className="overflow-hidden border border-[#E4E2DA] bg-white">
        <div className="flex items-center justify-between border-b border-[#E4E2DA] px-5 py-4">
          <div>
            <h2 className="text-sm font-semibold text-[#202824]">
              Code Changes
            </h2>
            <p className="mt-1 text-xs text-[#777B75]">
              Added and removed lines
            </p>
          </div>

          <span className="font-mono text-xs text-[#777B75]">
            {shortHash(commit.sha)}
          </span>
        </div>

        <div className="overflow-x-auto py-2">
          {diff.map((line, index) => (
            <DiffLine key={index} line={line} index={index} />
          ))}
        </div>
      </section>
    </div>
  );
}
