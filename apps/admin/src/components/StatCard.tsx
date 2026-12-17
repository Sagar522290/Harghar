import type { Stat } from "../data/dashboardData";
import Icon from "./Icon";
import { useNavigate } from "react-router-dom";

function StatCard({ stat }: { stat: Stat }) {
  const navigate = useNavigate();
  const destination =
    stat.label.includes("Order") ? "/admin/orders" :
    stat.label.includes("Customer") ? "/admin/customers" :
    "/admin/pricing";
  return (
    <article className="stat-card">
      <div className="stat-heading">
        <span className={`stat-icon ${stat.tone}`}><Icon name={stat.icon} size={16} /></span>
        <span>{stat.label}</span>
        <button className="icon-button" type="button" aria-label={`Open ${stat.label} details`} onClick={() => navigate(destination)}><Icon name="chevron" size={14} /></button>
      </div>
      <strong className="stat-value">{stat.value}</strong>
      <p className="stat-note">{stat.note} <span className="positive">{stat.change}</span></p>
    </article>
  );
}

export default StatCard;
