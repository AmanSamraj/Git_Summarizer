
import { useMemo, useState } from "react";
import {
  GitPullRequest,
  Search,
  GitMerge,
  CheckCircle2,
  Clock3,
  XCircle,
  ArrowUpRight,
  FileCode2,
  Plus,
  Minus,
  UserRound,
  ExternalLink,
  Sparkles,
  X,
} from "lucide-react";

const demoPullRequests = [
  {
    id: 128,
    title: "Add user authentication and protected routes",
    author: "alex-morgan",
    branch: "feature/auth",
    base: "main",
    status: "Open",
    date: "2 hours ago",
    files: 8,
    additions: 342,
    deletions: 76,
    labels: ["enhancement", "security"],
    description:
      "Introduces authentication flow, protected routes, session handling and login validation.",
    summary:
      "This pull request adds an authentication system to protect application routes. It introduces login validation, session management and route protection so unauthorized users cannot access private pages.",
    impact: "Improves application security and enables user-specific experiences.",
    risks: ["Authentication edge cases should be tested.", "Session expiration behavior needs verification."],
  },
  {
    id: 126,
    title: "Optimize repository loading performance",
    author: "sarah-dev",
    branch: "perf/repository-loading",
    base: "main",
    status: "Merged",
    date: "Yesterday",
    files: 5,
    additions: 118,
    deletions: 204,
    labels: ["performance"],
    description:
      "Reduces redundant API requests and improves loading time for repository pages.",
    summary:
      "Optimizes repository loading by removing redundant requests and simplifying data fetching. This reduces unnecessary network traffic and improves the repository page experience.",
    impact: "Faster repository loading and fewer unnecessary requests.",
    risks: ["Verify cache invalidation for recently updated repositories."],
  },
  {
    id: 124,
    title: "Fix mobile navigation overflow",
    author: "dev-jordan",
    branch: "fix/mobile-navigation",
    base: "main",
    status: "Open",
    date: "2 days ago",
    files: 3,
    additions: 64,
    deletions: 21,
    labels: ["bug"],
    description:
      "Fixes navigation menu overflow on smaller screens and improves mobile spacing.",
    summary:
      "Fixes a mobile navigation issue where menu items overflowed on small screens. The update adjusts layout sizing and spacing for mobile devices.",
    impact: "Improves usability on mobile screen sizes.",
    risks: ["Test navigation across multiple viewport sizes."],
  },
  {
    id: 121,
    title: "Update documentation and setup instructions",
    author: "lee-codes",
    branch: "docs/setup-guide",
    base: "main",
    status: "Closed",
    date: "4 days ago",
    files: 4,
    additions: 190,
    deletions: 32,
    labels: ["documentation"],
    description:
      "Updates project documentation, setup instructions and troubleshooting steps.",
    summary:
      "Refreshes setup documentation with updated installation steps and troubleshooting information.",
    impact: "Makes the project easier for new developers to set up.",
    risks: [],
  },
  {
    id: 119,
    title: "Add caching to API responses",
    author: "alex-morgan",
    branch: "feature/api-cache",
    base: "main",
    status: "Merged",
    date: "5 days ago",
    files: 6,
    additions: 271,
    deletions: 49,
    labels: ["performance", "enhancement"],
    description:
      "Adds caching for frequently requested API data to reduce response time.",
    summary:
      "Introduces API response caching to reduce repeated data fetching. Frequently requested data can be reused, which improves response times and reduces server load.",
    impact: "Improves performance and reduces API request volume.",
    risks: ["Cache expiration policy needs monitoring."],
  },
  {
    id: 117,
    title: "Remove unused dependencies",
    author: "sarah-dev",
    branch: "chore/cleanup",
    base: "main",
    status: "Closed",
    date: "1 week ago",
    files: 2,
    additions: 12,
    deletions: 340,
    labels: ["maintenance"],
    description:
      "Removes unused packages and cleans up the dependency configuration.",
    summary:
      "Removes unused dependencies and cleans up package configuration, reducing maintenance overhead.",
    impact: "Smaller dependency footprint and easier maintenance.",
    risks: [],
  },
];

const statusStyles = {
  Open: "bg-[#DCE7DC] text-[#3F634C]",
  Merged: "bg-[#E7DFF0] text-[#705786]",
  Closed: "bg-[#EEEEE8] text-[#777B75]",
};

const labelStyles = {
  enhancement: "bg-[#E6EFE7] text-[#466B50]",
  security: "bg-[#F5E5DE] text-[#A45D47]",
  performance: "bg-[#E4EAF0] text-[#5C7188]",
  bug: "bg-[#F5E3DE] text-[#AA6250]",
  documentation: "bg-[#F0E9D8] text-[#8D7445]",
  maintenance: "bg-[#EAEAE5] text-[#6E746C]",
};

function StatusBadge({ status }) {
  const Icon =
    status === "Open"
      ? GitPullRequest
      : status === "Merged"
      ? GitMerge
      : XCircle;

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium ${statusStyles[status]}`}
    >
      <Icon size={13} />
      {status}
    </span>
  );
}

function StatBox({ icon: Icon, label, value, color }) {
  return (
    <div className="rounded-xl border border-[#E4E2DA] bg-white p-4">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs text-[#777B75]">{label}</span>
        <Icon size={16} className={color} />
      </div>
      <p className="text-2xl font-semibold text-[#202824]">{value}</p>
    </div>
  );
}

function PullRequestDetails({ pr, onClose }) {
  if (!pr) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#202824]/40 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E4E2DA] bg-[#F5F3EE] shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 flex items-center justify-between border-b border-[#E4E2DA] bg-[#F5F3EE] px-6 py-4">
          <div className="flex items-center gap-2 text-sm text-[#777B75]">
            <GitPullRequest size={16} />
            Pull request #{pr.id}
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-[#777B75] hover:bg-[#EEEEE8]"
          >
            <X size={18} />
          </button>
        </div>

        <div className="space-y-6 p-6">
          <h2 className="text-xl font-semibold leading-snug text-[#202824]">
            {pr.title}
          </h2>

          <div className="flex flex-wrap items-center gap-3">
            <StatusBadge status={pr.status} />
            <span className="text-xs text-[#777B75]">
              <span className="font-medium text-[#202824]">{pr.author}</span> opened · {pr.date}
            </span>
          </div>

          <div className="rounded-xl border border-[#E4E2DA] bg-white p-4">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#777B75]">
              Branch information
            </p>
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <code className="rounded bg-[#EEEEE8] px-2 py-1 text-[#3F634C]">
                {pr.branch}
              </code>
              <ArrowUpRight size={14} className="text-[#777B75]" />
              <span className="text-[#777B75]">into</span>
              <code className="rounded bg-[#EEEEE8] px-2 py-1 text-[#202824]">
                {pr.base}
              </code>
            </div>
          </div>

          <div>
            <h3 className="mb-2 text-sm font-semibold text-[#202824]">Description</h3>
            <p className="text-sm leading-6 text-[#777B75]">{pr.description}</p>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-lg border border-[#E4E2DA] bg-white p-3">
              <p className="text-xs text-[#777B75]">Files</p>
              <p className="mt-1 font-semibold text-[#202824]">{pr.files}</p>
            </div>
            <div className="rounded-lg border border-[#E4E2DA] bg-white p-3">
              <p className="text-xs text-[#777B75]">Additions</p>
              <p className="mt-1 font-semibold text-[#527A62]">+{pr.additions}</p>
            </div>
            <div className="rounded-lg border border-[#E4E2DA] bg-white p-3">
              <p className="text-xs text-[#777B75]">Deletions</p>
              <p className="mt-1 font-semibold text-[#C66A5C]">-{pr.deletions}</p>
            </div>
          </div>

          <div className="rounded-xl border border-[#DCE7DC] bg-[#F0F5EF] p-4">
            <div className="mb-3 flex items-center gap-2">
              <Sparkles size={16} className="text-[#527A62]" />
              <h3 className="text-sm font-semibold text-[#3F634C]">AI Summary</h3>
              <span className="rounded bg-[#DCE7DC] px-1.5 py-0.5 text-[10px] text-[#3F634C]">
                DEMO
              </span>
            </div>
            <p className="text-sm leading-6 text-[#4D5D4F]">{pr.summary}</p>

            <div className="mt-4">
              <p className="mb-1 text-xs font-semibold text-[#3F634C]">Impact</p>
              <p className="text-sm leading-5 text-[#4D5D4F]">{pr.impact}</p>
            </div>

            {pr.risks?.length > 0 && (
              <div className="mt-4">
                <p className="mb-2 text-xs font-semibold text-[#9A6D36]">Things to review</p>
                <ul className="space-y-1">
                  {pr.risks.map((risk, index) => (
                    <li key={index} className="text-sm text-[#7E684A]">
                      • {risk}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div>
            <h3 className="mb-2 text-sm font-semibold text-[#202824]">Labels</h3>
            <div className="flex flex-wrap gap-2">
              {pr.labels.map((label) => (
                <span
                  key={label}
                  className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                    labelStyles[label] || "bg-[#EEEEE8] text-[#777B75]"
                  }`}
                >
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PullRequests() {
  const [pullRequests] = useState(demoPullRequests);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedPR, setSelectedPR] = useState(null);

  const filters = ["All", "Open", "Merged", "Closed"];

  const filteredPRs = useMemo(() => {
    return pullRequests.filter((pr) => {
      const matchesFilter = filter === "All" || pr.status === filter;
      const query = search.toLowerCase();

      const matchesSearch =
        pr.title.toLowerCase().includes(query) ||
        pr.author.toLowerCase().includes(query) ||
        String(pr.id).includes(query) ||
        pr.branch.toLowerCase().includes(query);

      return matchesFilter && matchesSearch;
    });
  }, [pullRequests, filter, search]);

  const openCount = pullRequests.filter((pr) => pr.status === "Open").length;
  const mergedCount = pullRequests.filter((pr) => pr.status === "Merged").length;
  const closedCount = pullRequests.filter((pr) => pr.status === "Closed").length;

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="mb-2 text-xs font-medium uppercase tracking-wider text-[#777B75]">
            Developer workspace
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-[#202824]">
            Pull Requests
          </h1>
          <p className="mt-2 text-sm text-[#777B75]">
            Review changes, track contributions and understand pull requests.
          </p>
        </div>

        <button
          className="inline-flex items-center gap-2 rounded-lg bg-[#527A62] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#3F634C]"
          onClick={() =>
            alert("Create Pull Request will be available when GitHub integration is connected.")
          }
        >
          <Plus size={16} />
          New pull request
        </button>
      </div>

      {/* Demo banner */}
      <div className="flex items-start gap-3 rounded-xl border border-[#E6B86A]/50 bg-[#FBF4E5] p-3.5">
        <Clock3 size={17} className="mt-0.5 shrink-0 text-[#9A753A]" />
        <p className="text-xs leading-5 text-[#82683D]">
          <span className="font-semibold">Demo data:</span> These pull requests are sample records.
          Real GitHub pull requests will appear after API integration.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <StatBox icon={GitPullRequest} label="Open PRs" value={openCount} color="text-[#527A62]" />
        <StatBox icon={GitMerge} label="Merged PRs" value={mergedCount} color="text-[#705786]" />
        <StatBox icon={XCircle} label="Closed PRs" value={closedCount} color="text-[#777B75]" />
      </div>

      {/* PR list */}
      <div className="overflow-hidden rounded-xl border border-[#E4E2DA] bg-white">
        {/* Filters and search */}
        <div className="flex flex-col gap-4 border-b border-[#E4E2DA] p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-1">
            {filters.map((item) => (
              <button
                key={item}
                onClick={() => setFilter(item)}
                className={`rounded-lg px-3 py-2 text-xs font-medium transition ${
                  filter === item
                    ? "bg-[#DCE7DC] text-[#3F634C]"
                    : "text-[#777B75] hover:bg-[#F5F3EE]"
                }`}
              >
                {item}
                <span className="ml-1.5 opacity-70">
                  {item === "All"
                    ? pullRequests.length
                    : pullRequests.filter((pr) => pr.status === item).length}
                </span>
              </button>
            ))}
          </div>

          <div className="relative w-full sm:max-w-xs">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#92958E]"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search pull requests..."
              className="w-full rounded-lg border border-[#E4E2DA] bg-[#FAFAF8] py-2 pl-9 pr-3 text-sm outline-none transition focus:border-[#527A62]"
            />
          </div>
        </div>

        {/* Table header */}
        <div className="hidden grid-cols-[minmax(0,1fr)_120px_120px] border-b border-[#E4E2DA] bg-[#FAFAF8] px-5 py-3 text-xs font-medium text-[#777B75] md:grid">
          <span>Pull request</span>
          <span>Status</span>
          <span>Updated</span>
        </div>

        {/* Rows */}
        {filteredPRs.length > 0 ? (
          <div className="divide-y divide-[#E4E2DA]">
            {filteredPRs.map((pr) => (
              <button
                key={pr.id}
                onClick={() => setSelectedPR(pr)}
                className="grid w-full grid-cols-1 gap-3 px-5 py-4 text-left transition hover:bg-[#FAFAF8] md:grid-cols-[minmax(0,1fr)_120px_120px] md:items-center"
              >
                <div className="min-w-0">
                  <div className="flex items-start gap-2">
                    <GitPullRequest
                      size={17}
                      className={`mt-0.5 shrink-0 ${
                        pr.status === "Open"
                          ? "text-[#527A62]"
                          : pr.status === "Merged"
                          ? "text-[#705786]"
                          : "text-[#92958E]"
                      }`}
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#202824] hover:text-[#527A62]">
                        {pr.title}
                      </p>
                      <p className="mt-1 text-xs text-[#92958E]">
                        #{pr.id} opened by {pr.author}
                      </p>
                    </div>
                  </div>

                  <div className="mt-2 flex flex-wrap items-center gap-2 pl-6">
                    {pr.labels.map((label) => (
                      <span
                        key={label}
                        className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                          labelStyles[label] || "bg-[#EEEEE8] text-[#777B75]"
                        }`}
                      >
                        {label}
                      </span>
                    ))}
                    <span className="inline-flex items-center gap-1 text-[11px] text-[#92958E]">
                      <FileCode2 size={12} />
                      {pr.files} files
                    </span>
                    <span className="text-[11px] font-medium text-[#527A62]">
                      +{pr.additions}
                    </span>
                    <span className="text-[11px] font-medium text-[#C66A5C]">
                      -{pr.deletions}
                    </span>
                  </div>
                </div>

                <div>
                  <StatusBadge status={pr.status} />
                </div>

                <div className="flex items-center justify-between text-xs text-[#92958E] md:block">
                  <span>{pr.date}</span>
                  <ExternalLink size={14} className="md:hidden" />
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="flex min-h-[250px] flex-col items-center justify-center px-6 text-center">
            <GitPullRequest size={28} className="mb-3 text-[#B8BBB3]" />
            <p className="text-sm font-medium text-[#202824]">No pull requests found</p>
            <p className="mt-1 text-xs text-[#92958E]">
              Try changing your filter or search query.
            </p>
          </div>
        )}
      </div>

      <PullRequestDetails pr={selectedPR} onClose={() => setSelectedPR(null)} />
    </div>
  );
}
