import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Bell,
  X,
  ArrowUpRight,
  LayoutDashboard,
  GitBranch,
  GitCommitHorizontal,
  ChartNoAxesCombined,
  FileText,
  Settings,
  GitPullRequest,
  Menu,
} from "lucide-react";

const searchItems = [
  {
    title: "Overview",
    description: "Main dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
    keywords: "home dashboard overview",
  },
  {
    title: "Repositories",
    description: "Analyze GitHub repositories",
    path: "/repositories",
    icon: GitBranch,
    keywords: "github repository repos analyze",
  },
  {
    title: "Commit History",
    description: "Browse and search commits",
    path: "/commits",
    icon: GitCommitHorizontal,
    keywords: "commit history git changes code",
  },
  {
    title: "Pull Requests",
    description: "View pull requests",
    path: "/pull-requests",
    icon: GitPullRequest,
    keywords: "pull request merge prs",
  },
  {
    title: "Analytics",
    description: "Developer activity and insights",
    path: "/analytics",
    icon: ChartNoAxesCombined,
    keywords: "analytics chart statistics activity",
  },
  {
    title: "Reports",
    description: "Repository reports",
    path: "/reports",
    icon: FileText,
    keywords: "reports export summary",
  },
  {
    title: "Settings",
    description: "Application settings",
    path: "/settings",
    icon: Settings,
    keywords: "settings preferences configuration",
  },
];

export default function Topbar({ onMenuClick }) {
  const navigate = useNavigate();

  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const searchRef = useRef(null);
  const containerRef = useRef(null);

const filteredResults = searchItems
  .map((item) => {
    const searchText = query.toLowerCase().trim();
    const title = item.title.toLowerCase();
    const description = item.description.toLowerCase();
    const keywords = item.keywords.toLowerCase();

    let score = 0;

    if (!searchText) return { ...item, score: 0 };

    // Highest priority: exact title match
    if (title === searchText) score += 100;

    // Title starts with search
    if (title.startsWith(searchText)) score += 50;

    // Title contains search
    if (title.includes(searchText)) score += 30;

    // Description match
    if (description.includes(searchText)) score += 10;

    // Keyword match
    if (keywords.includes(searchText)) score += 5;

    return { ...item, score };
  })
  .filter((item) => query.trim() && item.score > 0)
  .sort((a, b) => b.score - a.score);

  // Ctrl + K / Cmd + K to open search
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOpen(true);
        searchRef.current?.focus();
      }

      if (e.key === "Escape") {
        setIsOpen(false);
        searchRef.current?.blur();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Close search dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const openResult = (item) => {
    navigate(item.path);
    setQuery("");
    setIsOpen(false);
    setSelectedIndex(0);
  };

const handleSearchKeyDown = (e) => {
  if (filteredResults.length === 0) {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
    }
    return;
  }

  if (e.key === "ArrowDown") {
    e.preventDefault();

    setSelectedIndex((prev) =>
      prev >= filteredResults.length - 1 ? 0 : prev + 1
    );
  }

  if (e.key === "ArrowUp") {
    e.preventDefault();

    setSelectedIndex((prev) =>
      prev <= 0 ? filteredResults.length - 1 : prev - 1
    );
  }

  if (e.key === "Enter") {
    e.preventDefault();

    const selectedItem = filteredResults[selectedIndex];

    if (selectedItem) {
      openResult(selectedItem);
    }
  }
};

  return (
    <header className="sticky top-0 z-20 flex min-h-[64px] items-center justify-between gap-3 border-b border-[#E4E2DA] bg-[#F5F3EE] px-4 sm:px-5 md:min-h-[72px] md:px-8">
      {/* Breadcrumb */}
      <div className="flex min-w-0 items-center gap-2 text-sm text-[#92958E]">
        <button type="button" onClick={onMenuClick} aria-label="Open navigation menu" className="-ml-2 flex h-10 w-10 shrink-0 items-center justify-center text-[#527A62] md:hidden">
          <Menu size={20} />
        </button>
        <span className="hidden sm:inline">Workspace</span>
        <span className="hidden sm:inline">/</span>
        <span className="truncate font-medium text-[#202824]">Overview</span>
      </div>

      {/* Right section */}
      <div className="flex shrink-0 items-center gap-1 sm:gap-3">
        {/* Search */}
        <div ref={containerRef} className="relative min-w-0 flex-1 md:flex-none">
          <div className="flex h-9 items-center gap-2 border border-[#E4E2DA] bg-white px-3 transition focus-within:border-[#527A62]">
            <input
              ref={searchRef}
              type="text"
              value={query}
              placeholder="Search..."
              onChange={(e) => {
                setQuery(e.target.value);
                setIsOpen(true);
                setSelectedIndex(0);
              }}
              onFocus={() => {
                if (query.trim()) setIsOpen(true);
              }}
              onKeyDown={handleSearchKeyDown}
              className="w-full min-w-0 bg-transparent text-sm text-[#202824] outline-none placeholder:text-[#92958E] md:w-[180px] md:text-xs"
            />

            {query ? (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setSelectedIndex(0);
                  searchRef.current?.focus();
                }}
                className="text-[#777B75] hover:text-[#202824]"
              >
                <X size={14} />
              </button>
            ) : null}
          </div>

          {/* Search Results */}
          {isOpen && query.trim() && (
            <div className="absolute right-0 top-11 z-50 w-[320px] border border-[#E4E2DA] bg-white shadow-lg">
              <div className="border-b border-[#E4E2DA] px-3 py-2">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#92958E]">
                  Search results
                </p>
              </div>

              {filteredResults.length > 0 ? (
                <div className="max-h-[350px] overflow-y-auto p-1.5">
                  {filteredResults.map((item, index) => {
                    const Icon = item.icon;
                    const isSelected = index === selectedIndex;

                    return (
                      <button
                        key={item.path}
                        type="button"
                        onMouseEnter={() => setSelectedIndex(index)}
                        onClick={() => openResult(item)}
                        className={`flex w-full items-center gap-3 px-3 py-2.5 text-left transition ${
                          isSelected
                            ? "bg-[#DCE7DC]"
                            : "hover:bg-[#F5F3EE]"
                        }`}
                      >
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center bg-[#EEEEE8] text-[#527A62]">
                          <Icon size={16} />
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium text-[#202824]">
                            {item.title}
                          </p>
                          <p className="mt-0.5 text-xs text-[#777B75]">
                            {item.description}
                          </p>
                        </div>

                        <ArrowUpRight
                          size={14}
                          className="text-[#92958E]"
                        />
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="px-4 py-8 text-center">
                  <Search
                    size={22}
                    className="mx-auto mb-2 text-[#92958E]"
                  />
                  <p className="text-sm text-[#202824]">
                    No results found
                  </p>
                  <p className="mt-1 text-xs text-[#777B75]">
                    Try a different keyword
                  </p>
                </div>
              )}

              <div className="flex items-center justify-between border-t border-[#E4E2DA] px-3 py-2">
                <span className="text-[10px] text-[#92958E]">
                  Navigate using ↑ ↓
                </span>
                <span className="text-[10px] text-[#92958E]">
                  Enter to open · Esc to close
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Notifications */}
        <button
          type="button"
          className="relative flex h-9 w-9 items-center justify-center text-[#777B75] transition hover:bg-[#EEEEE8]"
        >
          <Bell size={17} />
          <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#E6B86A]" />
        </button>

        {/* Profile */}
        <div className="ml-1 flex items-center gap-2 border-l border-[#E4E2DA] pl-3">
          <div className="flex h-8 w-8 items-center justify-center bg-[#DCE7DC] text-xs font-semibold text-[#365841]">
            AS
          </div>
          <span className="hidden text-sm text-[#202824] lg:block">
            Developer
          </span>
        </div>
      </div>
    </header>
  );
}
