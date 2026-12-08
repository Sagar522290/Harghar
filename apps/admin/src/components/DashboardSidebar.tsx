import logo from "../assets/HarGhar Logo.png";
import { sideGroups } from "../data/dashboardData";
import Icon from "./Icon";

interface DashboardSidebarProps {
  isOpen: boolean;
  onNavigate: () => void;
}

function DashboardSidebar({ isOpen, onNavigate }: DashboardSidebarProps) {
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
              <a
                key={item.label}
                href={item.label === "Authentication" ? "/login" : "#dashboard"}
                className={`sidebar-link ${groupIndex === 0 ? "active" : ""}`}
                onClick={onNavigate}
              >
                <Icon name={item.icon} size={15} />
                <span>{item.label}</span>
                {item.badge && <b className="sidebar-badge">{item.badge}</b>}
                {["Orders", "Customers", "Pages", "Blog", "Authentication", "Extended UI", "Multi Level"].includes(item.label) && (
                  <Icon name="chevron" size={12} />
                )}
              </a>
            ))}
          </section>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <span>HARghAR ADMIN</span>
        <b>Version 1.0.0</b>
      </div>
    </aside>
  );
}

export default DashboardSidebar;
