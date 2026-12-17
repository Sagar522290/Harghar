import logo from "../assets/HarGhar Logo.png";
import { sideGroups } from "../data/dashboardData";
import { NavLink, useLocation } from "react-router-dom";
import Icon from "./Icon";

interface DashboardSidebarProps {
  isOpen: boolean;
  onNavigate: () => void;
}

function DashboardSidebar({ isOpen, onNavigate }: DashboardSidebarProps) {
  const location = useLocation();

  return (
    <aside id="admin-sidebar" className={`sidebar ${isOpen ? "sidebar-open" : ""}`}>
      <a className="admin-brand" href="#dashboard" aria-label="HARghAR admin home">
        <img src={logo} alt="HARghAR" />
      </a>
      <div className="sidebar-rule" />
      <nav className="sidebar-nav" aria-label="Admin navigation">
        {sideGroups.map((group, groupIndex) => (
          <section className="sidebar-group" key={group.title ?? `group-${groupIndex}`}>
            {group.title && <h2 className="nav-caption">{group.title}</h2>}
            {group.items.map((item) => (
              <NavLink
                key={item.label}
                to={item.path}
                className={({ isActive }) => `sidebar-link ${isActive || (item.path === "/admin/dashboard" && location.pathname === "/") ? "active" : ""}`}
                onClick={onNavigate}
              >
                <Icon name={item.icon} size={15} />
                <span>{item.label}</span>
              </NavLink>
            ))}
          </section>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <div className="sidebar-status"><i /> System operational</div>
        <span>HARghAR ADMIN</span>
        <b>Version 1.0.0</b>
      </div>
    </aside>
  );
}

export default DashboardSidebar;
