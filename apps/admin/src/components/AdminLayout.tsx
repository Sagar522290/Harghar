import { useEffect, useState, type ReactNode } from "react";
import AdminHeader from "./AdminHeader";
import DashboardSidebar from "./DashboardSidebar";

interface AdminLayoutProps {
  children: ReactNode;
  mainId?: string;
}

function AdminLayout({ children, mainId }: AdminLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!sidebarOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSidebarOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [sidebarOpen]);

  return (
    <div className="admin-shell">
      <DashboardSidebar isOpen={sidebarOpen} onNavigate={() => setSidebarOpen(false)} />
      {sidebarOpen && (
        <button
          className="sidebar-backdrop"
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      <div className="admin-main">
        <AdminHeader
          menuOpen={sidebarOpen}
          onMenuClick={() => setSidebarOpen((open) => !open)}
        />
        <main className="dashboard" id={mainId}>
          {children}
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
