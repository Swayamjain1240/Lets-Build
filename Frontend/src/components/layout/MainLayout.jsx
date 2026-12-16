import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";

import AppSidebar from "../components/layout/AppSidebar.jsx";
import AppNavbar from "../components/layout/AppNavbar.jsx";

import NotificationProvider from "../context/NotificationContext.jsx";

import "../styles/workspace.css";
import "../styles/workspace-pages.css";

export default function MainLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const location = useLocation();

  return (
    <NotificationProvider>
      <div className="workspace-app min-h-screen">
        <AppSidebar
          open={sidebarOpen}
          collapsed={sidebarCollapsed}
          onClose={() => setSidebarOpen(false)}
          onCollapseChange={setSidebarCollapsed}
        />

        <div
          className={`workspace-main-shell min-h-screen transition-[margin] duration-300 ease-out ${
            sidebarCollapsed ? "lg:ml-[88px]" : "lg:ml-64"
          }`}
        >
          <AppNavbar
            onMenuClick={() => setSidebarOpen(true)}
            sidebarCollapsed={sidebarCollapsed}
            onSidebarToggle={() => setSidebarCollapsed((previous) => !previous)}
          />

          <main className="workspace-content min-h-[calc(100vh-5rem)] px-4 pb-10 pt-6 sm:px-6 lg:px-8 lg:pt-8">
            <div
              key={location.pathname}
              className="workspace-route"
              data-workspace-route={location.pathname}
            >
              <Outlet />
            </div>
          </main>
        </div>
      </div>
    </NotificationProvider>
  );
}
