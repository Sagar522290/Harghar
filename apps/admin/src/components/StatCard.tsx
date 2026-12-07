import type { Stat } from "../data/dashboardData";
import Icon from "./Icon";

function StatCard({ stat }: { stat: Stat }) {
  return (
    <article className="stat-card">
      <div className="stat-heading">
        <span className={`stat-icon ${stat.tone}`}><Icon name={stat.icon} size={16} /></span>
        <span>{stat.label}</span>
        <button className="icon-button" aria-label={`More ${stat.label} options`}><Icon name="chevron" size={14} /></button>
      </div>
      <strong className="stat-value">{stat.value}</strong>
      <p className="stat-note">{stat.note} <span className="positive">{stat.change}</span></p>
    </article>
  );
}

export default StatCard;
