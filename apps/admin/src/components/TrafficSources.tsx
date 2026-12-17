import type { Order } from "../api/client";

interface TrafficProps { orders: Order[] }

function TrafficSources({ orders }: TrafficProps) {
  const total = orders.length;
  const counts = {
    pending: orders.filter((order) => order.status === "pending").length,
    confirmed: orders.filter((order) => order.status === "confirmed").length,
    processing: orders.filter((order) => order.status === "processing").length,
    shipped: orders.filter((order) => order.status === "shipped").length,
    delivered: orders.filter((order) => order.status === "delivered").length,
  };
  return (
    <article className="panel traffic-panel">
      <div className="panel-title">
        <div>
          <h2>Order Status</h2>
          <p>Orders in selected period</p>
        </div>
        <button className="traffic-view-button" type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Overview</button>
      </div>
      <div className="donut-wrap">
        <div className="donut-chart">
          <div><strong>{total}</strong><span>Orders</span></div>
        </div>
      </div>
      <div className="traffic-legend">
        <span><i className="traffic-direct" />{counts.pending} Pending</span>
        <span><i className="traffic-google" />{counts.confirmed} Confirmed</span>
        <span><i className="traffic-social" />{counts.processing} Processing</span>
        <span><i className="traffic-referral" />{counts.shipped} Shipped</span>
        <span><i className="traffic-campaign" />{counts.delivered} Delivered</span>
      </div>
    </article>
  );
}

export default TrafficSources;
