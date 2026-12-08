import { useEffect, useState } from "react";
import AdminHeader from "../components/AdminHeader";
import CustomerChart from "../components/CustomerChart";
import DashboardSidebar from "../components/DashboardSidebar";
import DashboardTitle from "../components/DashboardTitle";
import PointsCard from "../components/PointsCard";
import PromoCard from "../components/PromoCard";
import RecentOrders from "../components/RecentOrders";
import RevenuePanel from "../components/RevenuePanel";
import StatCard from "../components/StatCard";
import TopCategories from "../components/TopCategories";
import TopSellingItems from "../components/TopSellingItems";
import TrafficSources from "../components/TrafficSources";
import { stats } from "../data/dashboardData";

function Dashboard() {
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
        <main className="dashboard" id="dashboard">
          <DashboardTitle />
          <div className="dashboard-grid">
            <div className="dashboard-primary">
              <section className="stats-grid" aria-label="Store overview">
                {stats.map((stat) => <StatCard key={stat.label} stat={stat} />)}
              </section>
              <section className="middle-grid">
                <RevenuePanel />
                <TrafficSources />
              </section>
              <section className="lower-grid">
                <TopSellingItems />
                <CustomerChart />
              </section>
              <RecentOrders />
            </div>
            <aside className="dashboard-rail">
              <PromoCard />
              <TopCategories />
              <PointsCard />
            </aside>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Dashboard;
