interface DashboardTitleProps {
  period: string;
  onPeriodChange: (period: string) => void;
}

function DashboardTitle({ period, onPeriodChange }: DashboardTitleProps) {
  const now = new Date();
  const hour = now.getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  const formatDate = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "2-digit",
    year: "numeric",
  });

  return (
    <div className="dashboard-title">
      <div className="dashboard-heading">
        <div className="dashboard-eyebrow">Overview</div>
        <h1>{greeting}, Admin</h1>
        <p>{formatDate.format(monthStart)} — {formatDate.format(monthEnd)}</p>
      </div>
      <select className="period-button dashboard-period" value={period} onChange={(event) => onPeriodChange(event.target.value)} aria-label="Dashboard period">
        <option>This month</option>
        <option>Last month</option>
        <option>This quarter</option>
      </select>
    </div>
  );
}

export default DashboardTitle;
