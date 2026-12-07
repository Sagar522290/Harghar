import { Link } from "react-router-dom";
import Icon from "./Icon";

interface AdminHeaderProps {
  onMenuClick: () => void;
}

function AdminHeader({ onMenuClick }: AdminHeaderProps) {
  return (
    <header className="admin-header">
      <button className="menu-toggle" onClick={onMenuClick} aria-label="Toggle menu">
        <Icon name="menu" />
      </button>
      <label className="admin-search">
        <Icon name="search" size={16} />
        <input type="search" placeholder="Search anything..." aria-label="Search dashboard" />
        <kbd>⌘ K</kbd>
      </label>
      <div className="header-actions">
        <button className="theme-toggle" aria-label="Theme options">
          <span>☼</span><i /><span>☾</span>
        </button>
        <button className="header-icon" aria-label="Notifications"><Icon name="bell" size={17} /><i /></button>
        <button className="header-icon calendar-icon" aria-label="Calendar"><Icon name="calendar" size={16} /></button>
        <Link className="profile-button" to="/login" aria-label="Admin login">A</Link>
      </div>
    </header>
  );
}

export default AdminHeader;
