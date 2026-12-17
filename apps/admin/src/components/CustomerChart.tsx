import { useState } from "react";
import type { Order } from "../api/client";

interface CustomerChartProps { orders: Order[] }

function CustomerChart({ orders }: CustomerChartProps) {
  const [period, setPeriod] = useState("Last week");
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const counts = days.map((_, index) => {
    const now = new Date();
    const start = new Date(now);
    start.setDate(now.getDate() - (6 - index));
    start.setHours(0, 0, 0, 0);
    const end = new Date(start);
    end.setHours(23, 59, 59, 999);
    const dayOrders = orders.filter((order) => {
      const date = new Date(order.createdAt);
      return date >= start && date <= end;
    });
    return {
      day: days[index],
      orders: dayOrders.length,
      income: dayOrders.reduce((sum, order) => sum + Number(order.total || 0), 0),
    };
  });
  const maxOrders = Math.max(1, ...counts.map((item) => item.orders));
  const maxIncome = Math.max(1, ...counts.map((item) => item.income));
  return (
    <article className="panel customers-panel">
      <div className="panel-title">
        <div>
          <h2>Weekly Sales</h2>
          <p>Weekly sales comparison</p>
        </div>
        <select className="period-button small" value={period} onChange={(event) => setPeriod(event.target.value)} aria-label="Sales period">
          <option>Last week</option>
          <option>This week</option>
          <option>This month</option>
        </select>
      </div>
      <div className="bar-chart" role="img" aria-label="Weekly comparison of orders and income">
        <div className="bar-y-labels">
          {[maxOrders, Math.round(maxOrders * .75), Math.round(maxOrders * .5), Math.round(maxOrders * .25), 0].map((label, index) => <span key={`axis-${index}-${label}`}>{label}</span>)}
        </div>
        <div className="bar-grid">
          {counts.map(({ day, orders, income }) => (
            <div className="bar-day" key={day}>
              <div className="bar-pair">
                <span className="bar-orange" style={{ height: `${orders / maxOrders * 120}px` }} />
                <span className="bar-purple" style={{ height: `${income / maxIncome * 120}px` }} />
              </div>
              <small>{day}</small>
            </div>
          ))}
        </div>
      </div>
      <div className="bar-legend">
        <span><i className="legend-order" />Orders</span>
        <span><i className="legend-income" />Income</span>
      </div>
    </article>
  );
}

export default CustomerChart;
