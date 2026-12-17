import CustomerChart from "../components/CustomerChart";
import DashboardTitle from "../components/DashboardTitle";
import AdminLayout from "../components/AdminLayout";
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
  return (
    <AdminLayout mainId="dashboard">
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
    </AdminLayout>
  );
}

export default Dashboard;
