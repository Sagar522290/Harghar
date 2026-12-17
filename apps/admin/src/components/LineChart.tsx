import type { Order } from "../api/client";

interface LineChartProps { orders: Order[] }

function LineChart({ orders }: LineChartProps) {
  const totals = [0, 0, 0, 0, 0, 0, 0];
  const counts = [0, 0, 0, 0, 0, 0, 0];
  const now = new Date();
  for (const order of orders) {
    const date = new Date(order.createdAt);
    const age = Math.floor((now.getTime() - date.getTime()) / 86400000);
    const index = 6 - age;
    if (index >= 0 && index < 7) {
      totals[index] += Number(order.total || 0);
      counts[index] += 1;
    }
  }
  const max = Math.max(1, ...totals, ...counts);
  const orderPoints = counts.map((value, index) => ({
    x: 40 + index * 77,
    y: 150 - (value / max) * 120,
  }));
  const incomePoints = totals.map((value, index) => ({
    x: 40 + index * 77,
    y: 150 - (value / max) * 120,
  }));
  const orderPath = orderPoints.map((point, index) => `${index === 0 ? "M" : "L"}${point.x} ${point.y}`).join(" ");
  const incomePath = incomePoints.map((point, index) => `${index === 0 ? "M" : "L"}${point.x} ${point.y}`).join(" ");
  return (
    <div className="line-chart">
      <div className="chart-legend">
        <span><i className="legend-order" />Order</span>
        <span><i className="legend-income" />Income</span>
      </div>
      <svg className="chart-svg" viewBox="0 0 520 195" role="img" aria-label="Weekly order and income trend">
        {[30, 60, 90, 120, 150].map((y) => (
          <g key={y}>
            <line x1="38" y1={y} x2="505" y2={y} className="chart-gridline" />
            <text x="12" y={y + 4} className="chart-axis">{Math.round(max * (150 - y) / 120).toLocaleString("en-IN")}</text>
          </g>
        ))}
        <path d={orderPath} className="chart-line-order" />
        <path d={incomePath} className="chart-line-income" />
        {orderPoints.map((point) => (
          <circle key={`order-${point.x}`} cx={point.x} cy={point.y} r="3" className="chart-point-order" />
        ))}
        {incomePoints.map((point) => (
          <circle key={`income-${point.x}`} cx={point.x} cy={point.y} r="3" className="chart-point-income" />
        ))}
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, index) => (
          <text key={day} x={40 + index * 77} y="187" textAnchor="middle" className="chart-axis">{day}</text>
        ))}
      </svg>
    </div>
  );
}

export default LineChart;
