
import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const sidebarWidth = collapsed ? "76px" : "248px";

  return (
    <div className="min-h-screen bg-[#F5F3EE]">
      <Sidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-30 bg-black/30 md:hidden"
        />
      )}

      <div
        className="min-h-screen transition-[margin] duration-200"
        className="min-h-screen transition-[margin] duration-200 md:ml-[var(--sidebar-width)]"
        style={{ "--sidebar-width": sidebarWidth }}
      >
        <Topbar onMenuClick={() => setMobileOpen(true)} />

        <main className="mx-auto w-full max-w-[1600px] px-4 py-5 sm:px-5 md:px-8 md:py-9">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
