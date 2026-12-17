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
import { useEffect, useMemo, useState } from "react";
import {
  listAdminCustomers,
  listAdminOrders,
  listProducts,
  type Customer,
  type Order,
  type Product,
} from "../api/client";
import type { Stat } from "../data/dashboardData";

function Dashboard() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [period, setPeriod] = useState("This month");

  useEffect(() => {
    Promise.all([listAdminOrders(), listAdminCustomers(), listProducts()])
      .then(([orderResult, customerResult, productResult]) => {
        setOrders(orderResult.data);
        setCustomers(customerResult.data);
        setProducts(productResult.data);
      })
      .finally(() => setLoading(false));
  }, []);

  const periodOrders = useMemo(() => {
    const now = new Date();
    return orders.filter((order) => {
      const date = new Date(order.createdAt);
      if (period === "Last month") {
        const start = new Date(now.getFullYear(), now.getMonth() - 1, 1);
        const end = new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59);
        return date >= start && date <= end;
      }
      if (period === "This quarter") {
        const quarter = Math.floor(now.getMonth() / 3);
        const start = new Date(now.getFullYear(), quarter * 3, 1);
        return date >= start && date <= now;
      }
      const start = new Date(now.getFullYear(), now.getMonth(), 1);
      return date >= start && date <= now;
    });
  }, [orders, period]);

  const totalSales = periodOrders.reduce((sum, order) => sum + Number(order.total || 0), 0);
  const dashboardStats: Stat[] = [
    { ...stats[0], value: periodOrders.length.toLocaleString("en-IN"), note: "Orders in selected period", change: `${periodOrders.length ? "+100%" : "0%"}` },
    { ...stats[1], value: customers.length.toLocaleString("en-IN"), note: "Registered customers", change: "+ Live" },
    { ...stats[2], value: customers.filter((customer) => customer.orderCount > 0).length.toLocaleString("en-IN"), note: "Customers with orders", change: "+ Live" },
    { ...stats[3], value: `₹${totalSales.toLocaleString("en-IN")}`, note: "Revenue in selected period", change: periodOrders.length ? "+ Live" : "0%" },
  ];

  return (
    <AdminLayout mainId="dashboard">
      <DashboardTitle period={period} onPeriodChange={setPeriod} />
      <div className="dashboard-grid">
        <div className="dashboard-primary">
          <section className="stats-grid" aria-label="Store overview">
            {dashboardStats.map((stat) => <StatCard key={stat.label} stat={stat} />)}
          </section>
          <section className="middle-grid">
            <RevenuePanel orders={periodOrders} />
            <TrafficSources orders={periodOrders} />
          </section>
          <section className="lower-grid">
            <TopSellingItems orders={periodOrders} />
            <CustomerChart orders={periodOrders} />
          </section>
          <RecentOrders orders={periodOrders} loading={loading} />
        </div>
        <aside className="dashboard-rail">
          <PromoCard />
          <TopCategories products={products} />
          <PointsCard productCount={products.length} />
        </aside>
      </div>
    </AdminLayout>
  );
}

export default Dashboard;
