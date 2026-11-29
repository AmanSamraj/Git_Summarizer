
import { useState } from "react";
import {
  Settings as SettingsIcon,
  FolderGit2,
  Sparkles,
  Palette,
  Info,
  Save,
  RotateCcw,
  Check,
  SlidersHorizontal,
} from "lucide-react";

const tabs = [
  { id: "general", label: "General", icon: SettingsIcon },
  { id: "repository", label: "Repository", icon: FolderGit2 },
  { id: "ai", label: "AI Preferences", icon: Sparkles },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "about", label: "About", icon: Info },
];

function Toggle({ enabled, onChange }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={enabled}
      onClick={() => onChange(!enabled)}
      className={`relative h-6 w-11 rounded-full transition ${
        enabled ? "bg-[#527A62]" : "bg-[#D5D6CF]"
      }`}
    >
      <span
        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-all ${
          enabled ? "left-[22px]" : "left-0.5"
        }`}
      />
    </button>
  );
}

function SettingRow({ title, description, children }) {
  return (
    <div className="flex flex-col gap-3 border-b border-[#E4E2DA] py-4 last:border-b-0 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <p className="text-sm font-medium text-[#202824]">{title}</p>
        {description && (
          <p className="mt-1 max-w-md text-xs leading-5 text-[#777B75]">
            {description}
          </p>
        )}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}

function SectionCard({ title, description, children }) {
  return (
    <section className="rounded-xl border border-[#E4E2DA] bg-white p-5">
      <div className="border-b border-[#E4E2DA] pb-4">
        <h2 className="text-sm font-semibold text-[#202824]">{title}</h2>
        {description && (
          <p className="mt-1 text-xs leading-5 text-[#777B75]">{description}</p>
        )}
      </div>
      {children}
    </section>
  );
}

export default function Settings() {
  const [activeTab, setActiveTab] = useState("general");
  const [saved, setSaved] = useState(false);

  const [settings, setSettings] = useState({
    workspaceName: "Git Summarizer Workspace",
    displayName: "Developer",
    defaultRepository: "facebook/react",
    autoAnalyze: true,
    showDemoData: true,
    summaryStyle: "Simple",
    explanationLevel: "Beginner friendly",
    includeRisks: true,
    includeImpact: true,
    theme: "Light",
    compactMode: false,
    showAnimations: true,
  });

  const updateSetting = (key, value) => {
    setSettings((current) => ({ ...current, [key]: value }));
    setSaved(false);
  };

  const handleSave = () => {
    // UI-only: local state, no backend persistence yet.
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleReset = () => {
    setSettings({
      workspaceName: "Git Summarizer Workspace",
      displayName: "Developer",
      defaultRepository: "facebook/react",
      autoAnalyze: true,
      showDemoData: true,
      summaryStyle: "Simple",
      explanationLevel: "Beginner friendly",
      includeRisks: true,
      includeImpact: true,
      theme: "Light",
      compactMode: false,
      showAnimations: true,
    });
    setSaved(false);
  };

  const inputClass =
    "w-full rounded-lg border border-[#E4E2DA] bg-[#FAFAF8] px-3 py-2.5 text-sm text-[#202824] outline-none transition focus:border-[#527A62]";

  const selectClass =
    "min-w-[180px] rounded-lg border border-[#E4E2DA] bg-[#FAFAF8] px-3 py-2.5 text-sm text-[#202824] outline-none focus:border-[#527A62]";

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="mb-2 text-xs font-medium uppercase tracking-wider text-[#777B75]">
            Developer workspace
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-[#202824]">
            Settings
          </h1>
          <p className="mt-2 text-sm text-[#777B75]">
            Customize your workspace and summarization preferences.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleReset}
            className="inline-flex items-center gap-2 rounded-lg border border-[#E4E2DA] bg-white px-3 py-2.5 text-sm font-medium text-[#777B75] transition hover:bg-[#F5F3EE]"
          >
            <RotateCcw size={15} />
            Reset
          </button>
          <button
            onClick={handleSave}
            className="inline-flex items-center gap-2 rounded-lg bg-[#527A62] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#3F634C]"
          >
            {saved ? <Check size={15} /> : <Save size={15} />}
            {saved ? "Saved" : "Save changes"}
          </button>
        </div>
      </div>

      {/* Notice */}
      <div className="flex items-start gap-3 rounded-xl border border-[#E6B86A]/50 bg-[#FBF4E5] p-3.5">
        <SlidersHorizontal size={16} className="mt-0.5 shrink-0 text-[#9A753A]" />
        <p className="text-xs leading-5 text-[#82683D]">
          <span className="font-semibold">Local settings preview:</span> Settings currently update
          this page's UI state only. Persistent saving and account-level preferences will be
          implemented later.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[220px_minmax(0,1fr)]">
        {/* Tabs */}
        <div className="h-fit rounded-xl border border-[#E4E2DA] bg-white p-2">
          <div className="mb-2 px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-[#92958E]">
            Preferences
          </div>
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`mb-1 flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-sm transition ${
                  active
                    ? "bg-[#DCE7DC] font-medium text-[#3F634C]"
                    : "text-[#777B75] hover:bg-[#F5F3EE] hover:text-[#202824]"
                }`}
              >
                <Icon size={16} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="min-w-0 space-y-5">
          {activeTab === "general" && (
            <>
              <SectionCard
                title="Workspace"
                description="Basic information about your developer workspace."
              >
                <div className="space-y-4 py-4">
                  <div>
                    <label className="mb-2 block text-xs font-medium text-[#777B75]">
                      Workspace name
                    </label>
                    <input
                      value={settings.workspaceName}
                      onChange={(e) => updateSetting("workspaceName", e.target.value)}
                      className={inputClass}
                      placeholder="Workspace name"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-xs font-medium text-[#777B75]">
                      Display name
                    </label>
                    <input
                      value={settings.displayName}
                      onChange={(e) => updateSetting("displayName", e.target.value)}
                      className={inputClass}
                      placeholder="Your display name"
                    />
                  </div>
                </div>
              </SectionCard>

              <SectionCard title="General behavior" description="Manage workspace behavior.">
                <SettingRow
                  title="Auto-analyze repositories"
                  description="Automatically start analysis after a repository is submitted."
                >
                  <Toggle
                    enabled={settings.autoAnalyze}
                    onChange={(value) => updateSetting("autoAnalyze", value)}
                  />
                </SettingRow>
                <SettingRow
                  title="Show demo data"
                  description="Allow sample records to appear when live API data is unavailable."
                >
                  <Toggle
                    enabled={settings.showDemoData}
                    onChange={(value) => updateSetting("showDemoData", value)}
                  />
                </SettingRow>
              </SectionCard>
            </>
          )}

          {activeTab === "repository" && (
            <>
              <SectionCard
                title="Repository preferences"
                description="Configure your default repository and analysis behavior."
              >
                <div className="py-4">
                  <label className="mb-2 block text-xs font-medium text-[#777B75]">
                    Default repository
                  </label>
                  <input
                    value={settings.defaultRepository}
                    onChange={(e) => updateSetting("defaultRepository", e.target.value)}
                    className={inputClass}
                    placeholder="owner/repository"
                  />
                  <p className="mt-2 text-xs text-[#92958E]">
                    Format: owner/repository
                  </p>
                </div>
                <SettingRow
                  title="Auto-analyze on selection"
                  description="Automatically analyze a repository when it is selected."
                >
                  <Toggle
                    enabled={settings.autoAnalyze}
                    onChange={(value) => updateSetting("autoAnalyze", value)}
                  />
                </SettingRow>
              </SectionCard>

              <SectionCard title="Analysis preferences">
                <SettingRow
                  title="Show demo fallback"
                  description="Display sample repository data when the backend is unavailable."
                >
                  <Toggle
                    enabled={settings.showDemoData}
                    onChange={(value) => updateSetting("showDemoData", value)}
                  />
                </SettingRow>
              </SectionCard>
            </>
          )}

          {activeTab === "ai" && (
            <>
              <SectionCard
                title="AI summary preferences"
                description="Customize how AI explains code changes."
              >
                <div className="space-y-4 py-4">
                  <div>
                    <label className="mb-2 block text-xs font-medium text-[#777B75]">
                      Summary style
                    </label>
                    <select
                      value={settings.summaryStyle}
                      onChange={(e) => updateSetting("summaryStyle", e.target.value)}
                      className={selectClass}
                    >
                      <option>Simple</option>
                      <option>Detailed</option>
                      <option>Technical</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-2 block text-xs font-medium text-[#777B75]">
                      Explanation level
                    </label>
                    <select
                      value={settings.explanationLevel}
                      onChange={(e) => updateSetting("explanationLevel", e.target.value)}
                      className={selectClass}
                    >
                      <option>Beginner friendly</option>
                      <option>Intermediate</option>
                      <option>Expert</option>
                    </select>
                  </div>
                </div>
                <SettingRow
                  title="Include code impact"
                  description="Explain how a change affects the project or its users."
                >
                  <Toggle
                    enabled={settings.includeImpact}
                    onChange={(value) => updateSetting("includeImpact", value)}
                  />
                </SettingRow>
                <SettingRow
                  title="Include potential risks"
                  description="Highlight possible bugs, security concerns or edge cases."
                >
                  <Toggle
                    enabled={settings.includeRisks}
                    onChange={(value) => updateSetting("includeRisks", value)}
                  />
                </SettingRow>
              </SectionCard>

              <div className="rounded-xl border border-[#DCE7DC] bg-[#F0F5EF] p-4">
                <div className="flex items-center gap-2">
                  <Sparkles size={16} className="text-[#527A62]" />
                  <p className="text-sm font-medium text-[#3F634C]">AI configuration</p>
                </div>
                <p className="mt-2 text-xs leading-5 text-[#617463]">
                  Model selection, API connection and token controls will be managed through
                  backend configuration. Your API key should never be stored in frontend settings.
                </p>
              </div>
            </>
          )}

          {activeTab === "appearance" && (
            <SectionCard
              title="Appearance"
              description="Customize how the workspace looks and feels."
            >
              <div className="py-4">
                <label className="mb-3 block text-xs font-medium text-[#777B75]">
                  Color theme
                </label>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {[
                    { name: "Light", bg: "#F5F3EE", surface: "#FFFFFF", text: "#202824" },
                    { name: "Dark", bg: "#202824", surface: "#2A342F", text: "#F5F3EE" },
                    { name: "System", bg: "#E8E8E3", surface: "#FFFFFF", text: "#202824" },
                  ].map((theme) => (
                    <button
                      key={theme.name}
                      onClick={() => updateSetting("theme", theme.name)}
                      className={`rounded-xl border p-3 text-left transition ${
                        settings.theme === theme.name
                          ? "border-[#527A62] ring-1 ring-[#527A62]/20"
                          : "border-[#E4E2DA] hover:border-[#C9D6C9]"
                      }`}
                    >
                      <div
                        className="mb-3 flex h-16 items-end gap-1 rounded-lg p-2"
                        style={{ backgroundColor: theme.bg }}
                      >
                        <div className="h-full w-1/4 rounded-sm" style={{ backgroundColor: theme.text, opacity: 0.85 }} />
                        <div className="flex-1 rounded-sm p-1" style={{ backgroundColor: theme.surface }}>
                          <div className="mb-1 h-1.5 w-1/2 rounded" style={{ backgroundColor: theme.text, opacity: 0.3 }} />
                          <div className="h-1.5 w-full rounded" style={{ backgroundColor: theme.text, opacity: 0.12 }} />
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-[#202824]">{theme.name}</span>
                        {settings.theme === theme.name && (
                          <Check size={14} className="text-[#527A62]" />
                        )}
                      </div>
                    </button>
                  ))}
                </div>
                <p className="mt-2 text-xs text-[#92958E]">
                  Theme selection is a preview preference; the full theme switching behavior is not
                  connected yet.
                </p>
              </div>

              <SettingRow
                title="Compact mode"
                description="Reduce spacing and padding throughout the workspace."
              >
                <Toggle
                  enabled={settings.compactMode}
                  onChange={(value) => updateSetting("compactMode", value)}
                />
              </SettingRow>

              <SettingRow
                title="Animations"
                description="Enable subtle interface transitions."
              >
                <Toggle
                  enabled={settings.showAnimations}
                  onChange={(value) => updateSetting("showAnimations", value)}
                />
              </SettingRow>
            </SectionCard>
          )}

          {activeTab === "about" && (
            <>
              <SectionCard title="About Git Summarizer" description="Project information">
                <div className="space-y-4 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#DCE7DC]">
                      <FolderGit2 size={23} className="text-[#3F634C]" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-[#202824]">Git Summarizer</h3>
                      <p className="mt-1 text-xs text-[#777B75]">AI-powered repository analysis</p>
                    </div>
                  </div>

                  <div className="divide-y divide-[#E4E2DA] rounded-lg border border-[#E4E2DA]">
                    {[
                      ["Version", "0.1.0 · Development"],
                      ["Frontend", "React + Vite"],
                      ["UI", "Tailwind CSS"],
                      ["Charts", "Recharts"],
                      ["Backend", "FastAPI (planned/integration)"],
                      ["AI", "OpenAI (backend integration)"],
                      ["Database", "Supabase"],
                    ].map(([label, value]) => (
                      <div
                        key={label}
                        className="flex items-center justify-between gap-4 px-3 py-3"
                      >
                        <span className="text-xs text-[#777B75]">{label}</span>
                        <span className="text-right text-xs font-medium text-[#202824]">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </SectionCard>

              <div className="rounded-xl border border-[#E4E2DA] bg-white p-4">
                <h3 className="text-sm font-semibold text-[#202824]">Project purpose</h3>
                <p className="mt-2 text-xs leading-5 text-[#777B75]">
                  Git Summarizer helps developers understand GitHub repositories, review code
                  changes, summarize commits and pull requests, and explore development analytics
                  through AI-generated insights.
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Save feedback */}
      {saved && (
        <div className="flex items-center gap-2 rounded-lg border border-[#DCE7DC] bg-[#F0F5EF] px-4 py-3 text-sm text-[#3F634C]">
          <Check size={16} />
          Settings updated in this page's current session.
        </div>
      )}
    </div>
  );
}
