import Icon from "./Icon";
import LineChart from "./LineChart";

function RevenuePanel() {
  return (
    <article className="panel revenue-panel">
      <div className="panel-title">
        <div>
          <h2>Total Revenue</h2>
          <p>Revenue overview for this week</p>
        </div>
        <button className="period-button small">This week <Icon name="chevron" size={12} /></button>
      </div>
      <LineChart />
    </article>
  );
}

export default RevenuePanel;
