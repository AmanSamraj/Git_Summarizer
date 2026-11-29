
import { useMemo, useState } from "react";
import {
  FileText,
  Download,
  CalendarDays,
  GitCommitHorizontal,
  Users,
  GitPullRequest,
  Activity,
  Eye,
  Clock,
  Search,
  FileSpreadsheet,
  FileType,
  CheckCircle2,
  X,
} from "lucide-react";

const reportTypes = [
  {
    id: "overview",
    title: "Repository Overview",
    description: "A complete overview of repository health and development activity.",
    icon: Activity,
    color: "#527A62",
    bg: "#DCE7DC",
  },
  {
    id: "commits",
    title: "Commit Activity",
    description: "Commit frequency, activity patterns and code change trends.",
    icon: GitCommitHorizontal,
    color: "#657E95",
    bg: "#E4EAF0",
  },
  {
    id: "contributors",
    title: "Contributor Report",
    description: "Contributor activity, participation and commit distribution.",
    icon: Users,
    color: "#8D7445",
    bg: "#F0E9D8",
  },
  {
    id: "pull-requests",
    title: "Pull Request Report",
    description: "PR status, merging activity and review trends.",
    icon: GitPullRequest,
    color: "#705786",
    bg: "#E7DFF0",
  },
];

const reportHistory = [
  {
    id: 1,
    name: "Repository Overview — React",
    type: "Repository Overview",
    repo: "facebook/react",
    date: "Nov 25, 2026",
    format: "PDF",
    status: "Ready",
  },
  {
    id: 2,
    name: "Commit Activity — React",
    type: "Commit Activity",
    repo: "facebook/react",
    date: "Nov 22, 2026",
    format: "CSV",
    status: "Ready",
  },
  {
    id: 3,
    name: "Contributor Report — React",
    type: "Contributor Report",
    repo: "facebook/react",
    date: "Nov 20, 2026",
    format: "PDF",
    status: "Ready",
  },
];

function ReportTypeCard({ report, selected, onSelect }) {
  const Icon = report.icon;

  return (
    <button
      onClick={onSelect}
      className={`relative flex h-full flex-col rounded-xl border p-4 text-left transition ${
        selected
          ? "border-[#527A62] bg-[#F0F5EF] ring-1 ring-[#527A62]/20"
          : "border-[#E4E2DA] bg-white hover:border-[#C9D6C9]"
      }`}
    >
      {selected && (
        <CheckCircle2
          size={16}
          className="absolute right-3 top-3 text-[#527A62]"
        />
      )}

      <div
        className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg"
        style={{ backgroundColor: report.bg }}
      >
        <Icon size={19} style={{ color: report.color }} />
      </div>

      <h3 className="text-sm font-semibold text-[#202824]">{report.title}</h3>
      <p className="mt-1.5 text-xs leading-5 text-[#777B75]">
        {report.description}
      </p>
    </button>
  );
}

function ReportPreview({ report, onClose }) {
  if (!report) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#202824]/40 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#E4E2DA] bg-[#F5F3EE] shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 flex items-center justify-between border-b border-[#E4E2DA] bg-[#F5F3EE] px-5 py-4">
          <div className="flex items-center gap-2">
            <FileText size={17} className="text-[#527A62]" />
            <span className="text-sm font-semibold text-[#202824]">Report Preview</span>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-[#777B75] hover:bg-[#EEEEE8]"
          >
            <X size={18} />
          </button>
        </div>

        <div className="space-y-5 p-6">
          <div className="rounded-xl border border-[#E4E2DA] bg-white p-6">
            <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#527A62]">
              Git Summarizer · Demo report
            </p>
            <h1 className="mt-3 text-2xl font-semibold text-[#202824]">
              {report.title}
            </h1>
            <p className="mt-2 text-sm text-[#777B75]">
              Repository: {report.repo}
            </p>
            <p className="mt-1 text-xs text-[#92958E]">
              Reporting period: {report.period}
            </p>

            <div className="my-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                ["Commits", "128"],
                ["Contributors", "12"],
                ["Pull requests", "24"],
                ["Files changed", "86"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-lg bg-[#F5F3EE] p-3">
                  <p className="text-[10px] text-[#777B75]">{label}</p>
                  <p className="mt-1 text-lg font-semibold text-[#202824]">{value}</p>
                </div>
              ))}
            </div>

            <div className="space-y-4 border-t border-[#E4E2DA] pt-5">
              <div>
                <h3 className="text-sm font-semibold text-[#202824]">Executive summary</h3>
                <p className="mt-2 text-sm leading-6 text-[#777B75]">
                  This sample report summarizes repository activity, development contributions,
                  code changes and pull request trends for the selected period. Repository data
                  will be populated dynamically after integration.
                </p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-[#202824]">Development activity</h3>
                <p className="mt-2 text-sm leading-6 text-[#777B75]">
                  Activity is distributed across the reporting period, with contribution and
                  change metrics available for further review.
                </p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-[#202824]">Key observations</h3>
                <ul className="mt-2 space-y-1 text-sm text-[#777B75]">
                  <li>• Repository activity overview</li>
                  <li>• Contributor participation summary</li>
                  <li>• Code additions and deletions</li>
                  <li>• Pull request status distribution</li>
                </ul>
              </div>
            </div>

            <div className="mt-6 rounded-lg border border-[#E6B86A]/40 bg-[#FBF4E5] p-3">
              <p className="text-xs leading-5 text-[#82683D]">
                Preview uses sample data. This report is not an actual export and should not be
                treated as real repository analytics.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Reports() {
  const [selectedType, setSelectedType] = useState("overview");
  const [dateFrom, setDateFrom] = useState("2026-11-01");
  const [dateTo, setDateTo] = useState("2026-11-28");
  const [repository, setRepository] = useState("facebook/react");
  const [historySearch, setHistorySearch] = useState("");
  const [preview, setPreview] = useState(null);

  const selectedReport = reportTypes.find((item) => item.id === selectedType);

  const filteredHistory = useMemo(() => {
    const query = historySearch.toLowerCase();
    return reportHistory.filter(
      (item) =>
        item.name.toLowerCase().includes(query) ||
        item.repo.toLowerCase().includes(query) ||
        item.type.toLowerCase().includes(query)
    );
  }, [historySearch]);

  const openPreview = (type = selectedType) => {
    const report = reportTypes.find((item) => item.id === type);
    if (!report) return;

    setPreview({
      title: report.title,
      repo: repository,
      period: `${dateFrom} to ${dateTo}`,
    });
  };

  const handleGenerate = () => {
    openPreview(selectedType);
  };

  const handleExport = (format) => {
    alert(`${format} export will be enabled when report generation is connected to the backend.`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <p className="mb-2 text-xs font-medium uppercase tracking-wider text-[#777B75]">
          Developer workspace
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-[#202824]">Reports</h1>
        <p className="mt-2 text-sm text-[#777B75]">
          Generate and review repository development reports.
        </p>
      </div>

      {/* Demo banner */}
      <div className="flex items-start gap-3 rounded-xl border border-[#E6B86A]/50 bg-[#FBF4E5] p-3.5">
        <Clock size={16} className="mt-0.5 shrink-0 text-[#9A753A]" />
        <p className="text-xs leading-5 text-[#82683D]">
          <span className="font-semibold">Preview mode:</span> Report previews currently use sample data.
          PDF and CSV export will be enabled after report generation integration.
        </p>
      </div>

      {/* Generate report */}
      <div className="rounded-xl border border-[#E4E2DA] bg-white p-5">
        <div className="mb-5">
          <h2 className="text-sm font-semibold text-[#202824]">Create a report</h2>
          <p className="mt-1 text-xs text-[#777B75]">
            Select a report type and reporting period.
          </p>
        </div>

        {/* Repository */}
        <div className="mb-5">
          <label className="mb-2 block text-xs font-medium text-[#777B75]">
            Repository
          </label>
          <input
            value={repository}
            onChange={(e) => setRepository(e.target.value)}
            placeholder="owner/repository"
            className="w-full rounded-lg border border-[#E4E2DA] bg-[#FAFAF8] px-3 py-2.5 text-sm text-[#202824] outline-none focus:border-[#527A62]"
          />
        </div>

        {/* Date range */}
        <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-xs font-medium text-[#777B75]">
              From
            </label>
            <div className="relative">
              <CalendarDays
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#92958E]"
              />
              <input
                type="date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                className="w-full rounded-lg border border-[#E4E2DA] bg-[#FAFAF8] py-2.5 pl-9 pr-3 text-sm text-[#202824] outline-none focus:border-[#527A62]"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs font-medium text-[#777B75]">
              To
            </label>
            <div className="relative">
              <CalendarDays
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#92958E]"
              />
              <input
                type="date"
                value={dateTo}
                min={dateFrom}
                onChange={(e) => setDateTo(e.target.value)}
                className="w-full rounded-lg border border-[#E4E2DA] bg-[#FAFAF8] py-2.5 pl-9 pr-3 text-sm text-[#202824] outline-none focus:border-[#527A62]"
              />
            </div>
          </div>
        </div>

        {/* Report types */}
        <div className="mb-5">
          <label className="mb-2 block text-xs font-medium text-[#777B75]">
            Report type
          </label>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {reportTypes.map((report) => (
              <ReportTypeCard
                key={report.id}
                report={report}
                selected={selectedType === report.id}
                onSelect={() => setSelectedType(report.id)}
              />
            ))}
          </div>
        </div>

        {/* Export format */}
        <div className="mb-5">
          <label className="mb-2 block text-xs font-medium text-[#777B75]">
            Export format
          </label>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => handleExport("PDF")}
              className="inline-flex items-center gap-2 rounded-lg border border-[#E4E2DA] bg-white px-3 py-2 text-xs font-medium text-[#202824] transition hover:bg-[#F5F3EE]"
            >
              <FileType size={15} className="text-[#C66A5C]" />
              PDF
            </button>
            <button
              onClick={() => handleExport("CSV")}
              className="inline-flex items-center gap-2 rounded-lg border border-[#E4E2DA] bg-white px-3 py-2 text-xs font-medium text-[#202824] transition hover:bg-[#F5F3EE]"
            >
              <FileSpreadsheet size={15} className="text-[#527A62]" />
              CSV
            </button>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-2 border-t border-[#E4E2DA] pt-4">
          <button
            onClick={handleGenerate}
            disabled={!repository.trim() || !dateFrom || !dateTo || dateFrom > dateTo}
            className="inline-flex items-center gap-2 rounded-lg bg-[#527A62] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#3F634C] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <FileText size={15} />
            Generate report preview
          </button>

          <button
            onClick={() => openPreview(selectedType)}
            disabled={!repository.trim() || !dateFrom || !dateTo || dateFrom > dateTo}
            className="inline-flex items-center gap-2 rounded-lg border border-[#E4E2DA] bg-white px-4 py-2.5 text-sm font-medium text-[#202824] transition hover:bg-[#F5F3EE] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Eye size={15} />
            Preview
          </button>
        </div>

        {dateFrom > dateTo && (
          <p className="mt-3 text-xs text-[#C66A5C]">The start date must be before the end date.</p>
        )}
      </div>

      {/* Report history */}
      <div className="overflow-hidden rounded-xl border border-[#E4E2DA] bg-white">
        <div className="flex flex-col gap-3 border-b border-[#E4E2DA] p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-sm font-semibold text-[#202824]">Recent reports</h2>
            <p className="mt-1 text-xs text-[#777B75]">Previously generated reports</p>
          </div>

          <div className="relative w-full sm:max-w-xs">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#92958E]"
            />
            <input
              value={historySearch}
              onChange={(e) => setHistorySearch(e.target.value)}
              placeholder="Search report history..."
              className="w-full rounded-lg border border-[#E4E2DA] bg-[#FAFAF8] py-2 pl-9 pr-3 text-sm outline-none focus:border-[#527A62]"
            />
          </div>
        </div>

        <div className="divide-y divide-[#E4E2DA]">
          {filteredHistory.map((report) => (
            <div
              key={report.id}
              className="flex flex-col gap-3 px-5 py-4 transition hover:bg-[#FAFAF8] sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex min-w-0 items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#DCE7DC]">
                  <FileText size={16} className="text-[#527A62]" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-[#202824]">{report.name}</p>
                  <p className="mt-1 text-xs text-[#92958E]">
                    {report.repo} · {report.date} · {report.format}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 pl-12 sm:pl-0">
                <span className="inline-flex items-center gap-1 rounded-md bg-[#DCE7DC] px-2 py-1 text-[10px] font-medium text-[#3F634C]">
                  <CheckCircle2 size={12} />
                  {report.status}
                </span>
                <button
                  onClick={() =>
                    setPreview({
                      title: report.name,
                      repo: report.repo,
                      period: report.date,
                    })
                  }
                  className="rounded-lg border border-[#E4E2DA] p-2 text-[#777B75] transition hover:bg-[#EEEEE8] hover:text-[#202824]"
                  title="Preview report"
                >
                  <Eye size={15} />
                </button>
                <button
                  onClick={() => handleExport(report.format)}
                  className="rounded-lg border border-[#E4E2DA] p-2 text-[#777B75] transition hover:bg-[#EEEEE8] hover:text-[#202824]"
                  title="Download report"
                >
                  <Download size={15} />
                </button>
              </div>
            </div>
          ))}

          {filteredHistory.length === 0 && (
            <div className="flex min-h-[180px] flex-col items-center justify-center text-center">
              <FileText size={24} className="mb-2 text-[#B8BBB3]" />
              <p className="text-sm font-medium text-[#202824]">No reports found</p>
              <p className="mt-1 text-xs text-[#92958E]">Try another search.</p>
            </div>
          )}
        </div>
      </div>

      <ReportPreview report={preview} onClose={() => setPreview(null)} />
    </div>
  );
}
