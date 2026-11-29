import Settings from "./pages/Settings";
import Reports from "./pages/Reports";
import Analytics from "./pages/Analytics";
import PullRequests from "./pages/PullRequests";
import CommitDetails from "./pages/CommitDetails";
import Commits from "./pages/Commits";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Repositories from "./pages/Repositories";
import DashboardLayout from "./components/layouts/DashboardLayout";
import Dashboard from "./pages/Dashboard";

function PlaceholderPage({ title, description }) {
  return (
    <div className="min-h-[400px]">
      <p className="mb-2 text-xs font-medium uppercase tracking-wider text-[#92958E]">
        Developer workspace
      </p>

      <h1 className="text-2xl font-semibold tracking-tight text-[#202824]">
        {title}
      </h1>

      <p className="mt-2 text-sm text-[#777B75]">{description}</p>

      <div className="mt-8 flex min-h-[280px] flex-col items-center justify-center border border-dashed border-[#D7D7CE] bg-white/50 text-center">
        <p className="text-sm font-medium text-[#202824]">
          This module is under development.
        </p>

        <p className="mt-2 text-xs text-[#92958E]">
          We'll build this section step by step.
        </p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />

          <Route path="/dashboard" element={<Dashboard />} />

          <Route path="/commits" element={<Commits />} />
          <Route path="/commits/:sha" element={<CommitDetails />} />
          
          <Route path="/pull-requests" element={<PullRequests />} />

          

          <Route path="/analytics" element={<Analytics />} />

          <Route path="/reports" element={<Reports />} />

          <Route path="/settings" element={<Settings />} />

          <Route
            path="/repositories"
            element={<Repositories />}
          />
          

          <Route
            path="*"
            element={<Navigate to="/dashboard" replace />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
