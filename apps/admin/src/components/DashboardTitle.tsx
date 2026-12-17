import Icon from "./Icon";

function DashboardTitle() {
  const now = new Date();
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
      <div>
        <h1>Dashboard</h1>
        <p>{formatDate.format(monthStart)} — {formatDate.format(monthEnd)}</p>
      </div>
      <button className="period-button">This month <Icon name="chevron" size={13} /></button>
    </div>
  );
}

export default DashboardTitle;
