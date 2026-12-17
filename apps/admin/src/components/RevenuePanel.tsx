import LineChart from "./LineChart";
import { useState } from "react";
import type { Order } from "../api/client";

interface RevenueProps { orders: Order[] }

function RevenuePanel({ orders }: RevenueProps) {
  const [period, setPeriod] = useState("This week");
  return (
    <article className="panel revenue-panel">
      <div className="panel-title">
        <div>
          <h2>Total Revenue</h2>
          <p>Revenue overview for this week</p>
        </div>
        <select className="period-button small" value={period} onChange={(event) => setPeriod(event.target.value)} aria-label="Revenue period">
          <option>This week</option>
          <option>Last week</option>
          <option>This month</option>
        </select>
      </div>
      <LineChart orders={orders} />
    </article>
  );
}

export default RevenuePanel;
