import Icon from "./Icon";

function DashboardTitle() {
  return (
    <div className="dashboard-title">
      <div>
        <h1>Dashboard</h1>
        <p>Monday, August 01 — Sunday, September 01, 2024</p>
      </div>
      <button className="period-button">This month <Icon name="chevron" size={13} /></button>
    </div>
  );
}

export default DashboardTitle;
