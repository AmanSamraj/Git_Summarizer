
import { useState } from "react";
import {
  Activity,
  GitCommitHorizontal,
  Users,
  GitPullRequest,
  TrendingUp,
  TrendingDown,
  CalendarDays,
  Code2,
  Clock,
  ArrowUpRight,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const activityData = [
  { day: "Mon", commits: 12, additions: 180, deletions: 65 },
  { day: "Tue", commits: 19, additions: 340, deletions: 110 },
  { day: "Wed", commits: 8, additions: 125, deletions: 48 },
  { day: "Thu", commits: 24, additions: 520, deletions: 210 },
  { day: "Fri", commits: 16, additions: 280, deletions: 95 },
  { day: "Sat", commits: 6, additions: 90, deletions: 30 },
  { day: "Sun", commits: 10, additions: 160, deletions: 70 },
];

const contributors = [
  { name: "Alex Morgan", username: "alex-morgan", commits: 86 },
  { name: "Sarah Chen", username: "sarah-dev", commits: 64 },
  { name: "Jordan Lee", username: "dev-jordan", commits: 48 },
  { name: "Lee Wilson", username: "lee-codes", commits: 35 },
  { name: "Chris Taylor", username: "chris-t", commits: 22 },
];

const languageData = [
  { name: "JavaScript", value: 42, color: "#527A62" },
  { name: "TypeScript", value: 28, color: "#7895AE" },
  { name: "Python", value: 16, color: "#E6B86A" },
  { name: "CSS", value: 9, color: "#B6A1C9" },
  { name: "Other", value: 5, color: "#C9CBC4" },
];

const summaryStats = [
  {
    label: "Total commits",
    value: "1,284",
    change: "+12.8%",
    positive: true,
    icon: GitCommitHorizontal,
  },
  {
    label: "Contributors",
    value: "18",
    change: "+2 this month",
    positive: true,
    icon: Users,
  },
  {
    label: "Pull requests",
    value: "36",
    change: "24 merged",
    positive: true,
    icon: GitPullRequest,
  },
  {
    label: "Activity score",
    value: "82.4",
    change: "+6.2 points",
    positive: true,
    icon: Activity,
  },
];

function StatCard({ stat }) {
  const Icon = stat.icon;

  return (
    <div className="rounded-xl border border-[#E4E2DA] bg-white p-4 transition hover:border-[#C9D6C9]">
      <div className="flex items-start justify-between">
        <p className="text-xs text-[#777B75]">{stat.label}</p>
        <Icon size={17} className="text-[#527A62]" />
      </div>

      <div className="mt-3 flex flex-wrap items-end gap-2">
        <h3 className="text-2xl font-semibold tracking-tight text-[#202824]">
          {stat.value}
        </h3>
        <span className="mb-1 inline-flex items-center gap-1 text-[11px] font-medium text-[#527A62]">
          <TrendingUp size={12} />
          {stat.change}
        </span>
      </div>
    </div>
  );
}

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-lg border border-[#E4E2DA] bg-white px-3 py-2 shadow-sm">
      <p className="mb-1 text-xs font-medium text-[#202824]">{label}</p>
      {payload.map((item) => (
        <p key={item.dataKey} className="text-xs text-[#777B75]">
          {item.name}: <span className="font-medium text-[#202824]">{item.value}</span>
        </p>
      ))}
    </div>
  );
}

export default function Analytics() {
  const [period, setPeriod] = useState("7 days");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="mb-2 text-xs font-medium uppercase tracking-wider text-[#777B75]">
            Developer workspace
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-[#202824]">
            Analytics
          </h1>
          <p className="mt-2 text-sm text-[#777B75]">
            Understand development activity, contributions and repository trends.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-[#E4E2DA] bg-white px-3 py-2">
          <CalendarDays size={15} className="text-[#777B75]" />
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="bg-transparent text-sm text-[#202824] outline-none"
          >
            <option>7 days</option>
            <option>30 days</option>
            <option>90 days</option>
          </select>
        </div>
      </div>

      {/* Demo notice */}
      <div className="flex items-start gap-3 rounded-xl border border-[#E6B86A]/50 bg-[#FBF4E5] p-3.5">
        <Clock size={16} className="mt-0.5 shrink-0 text-[#9A753A]" />
        <p className="text-xs leading-5 text-[#82683D]">
          <span className="font-semibold">Demo analytics:</span> Displayed numbers and charts are sample data.
          They will be replaced with repository-specific analytics after API integration.
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {summaryStats.map((stat) => (
          <StatCard key={stat.label} stat={stat} />
        ))}
      </div>

      {/* Activity chart */}
      <div className="rounded-xl border border-[#E4E2DA] bg-white p-5">
        <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold text-[#202824]">Commit activity</h2>
            <p className="mt-1 text-xs text-[#777B75]">Commits per day · {period}</p>
          </div>
          <div className="flex items-center gap-2 text-xs text-[#527A62]">
            <span className="h-2 w-2 rounded-full bg-[#527A62]" />
            Commits
          </div>
        </div>

        <div className="h-[280px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={activityData} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="commitFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#527A62" stopOpacity={0.18} />
                  <stop offset="95%" stopColor="#527A62" stopOpacity={0.01} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="#EAE8E1" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#92958E" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: "#92958E" }} axisLine={false} tickLine={false} />
              <Tooltip content={<ChartTooltip />} />
              <Area
                type="monotone"
                dataKey="commits"
                name="Commits"
                stroke="#527A62"
                strokeWidth={2}
                fill="url(#commitFill)"
                activeDot={{ r: 4, fill: "#527A62" }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Secondary charts */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        {/* Contributors */}
        <div className="rounded-xl border border-[#E4E2DA] bg-white p-5">
          <div className="mb-5">
            <h2 className="text-sm font-semibold text-[#202824]">Top contributors</h2>
            <p className="mt-1 text-xs text-[#777B75]">Commit distribution by developer</p>
          </div>

          <div className="space-y-4">
            {contributors.map((person, index) => (
              <div key={person.username}>
                <div className="mb-1.5 flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-2">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#DCE7DC] text-[10px] font-semibold text-[#3F634C]">
                      {person.name
                        .split(" ")
                        .map((word) => word[0])
                        .join("")}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-medium text-[#202824]">{person.name}</p>
                      <p className="truncate text-[10px] text-[#92958E]">{person.username}</p>
                    </div>
                  </div>
                  <span className="shrink-0 text-xs font-medium text-[#202824]">
                    {person.commits}
                  </span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-[#EEEEE8]">
                  <div
                    className="h-full rounded-full bg-[#527A62]"
                    style={{ width: `${(person.commits / contributors[0].commits) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Languages */}
        <div className="rounded-xl border border-[#E4E2DA] bg-white p-5">
          <div className="mb-4">
            <h2 className="text-sm font-semibold text-[#202824]">Languages</h2>
            <p className="mt-1 text-xs text-[#777B75]">Codebase composition by language</p>
          </div>

          <div className="flex flex-col items-center sm:flex-row">
            <div className="h-[210px] w-full max-w-[240px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={languageData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={58}
                    outerRadius={85}
                    paddingAngle={3}
                    stroke="none"
                  >
                    {languageData.map((item) => (
                      <Cell key={item.name} fill={item.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<ChartTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="w-full space-y-3">
              {languageData.map((lang) => (
                <div key={lang.name} className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: lang.color }} />
                    <span className="text-xs text-[#777B75]">{lang.name}</span>
                  </div>
                  <span className="text-xs font-medium text-[#202824]">{lang.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Code changes chart */}
      <div className="rounded-xl border border-[#E4E2DA] bg-white p-5">
        <div className="mb-5">
          <h2 className="text-sm font-semibold text-[#202824]">Code changes</h2>
          <p className="mt-1 text-xs text-[#777B75]">Lines added vs removed each day</p>
        </div>

        <div className="mb-4 flex flex-wrap items-center gap-4 text-xs">
          <span className="flex items-center gap-2 text-[#527A62]">
            <span className="h-2 w-2 rounded-full bg-[#527A62]" />
            Additions
          </span>
          <span className="flex items-center gap-2 text-[#C66A5C]">
            <span className="h-2 w-2 rounded-full bg-[#C66A5C]" />
            Deletions
          </span>
        </div>

        <div className="h-[260px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={activityData} barGap={3} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
              <CartesianGrid stroke="#EAE8E1" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#92958E" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: "#92958E" }} axisLine={false} tickLine={false} />
              <Tooltip content={<ChartTooltip />} />
              <Bar dataKey="additions" name="Additions" fill="#527A62" radius={[4, 4, 0, 0]} />
              <Bar dataKey="deletions" name="Deletions" fill="#C66A5C" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom insight */}
      <div className="flex items-start gap-3 rounded-xl border border-[#DCE7DC] bg-[#F0F5EF] p-4">
        <TrendingUp size={17} className="mt-0.5 shrink-0 text-[#527A62]" />
        <div>
          <h3 className="text-sm font-medium text-[#3F634C]">Activity overview</h3>
          <p className="mt-1 text-xs leading-5 text-[#617463]">
            The sample data shows Thursday as the most active day. Once connected to GitHub,
            this section will automatically identify real activity peaks and repository trends.
          </p>
        </div>
      </div>
    </div>
  );
}
