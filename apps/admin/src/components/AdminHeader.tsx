import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { toggleTheme } from "../redux/store";
import { clearAuth } from "../api/client";
import Icon from "./Icon";

interface AdminHeaderProps {
  menuOpen: boolean;
  onMenuClick: () => void;
}

function AdminHeader({ menuOpen, onMenuClick }: AdminHeaderProps) {
  const dispatch = useAppDispatch();
  const isDarkTheme = useAppSelector((state) => state.theme.mode === "dark");
  const navigate = useNavigate();

  function handleLogout() {
    clearAuth();
    navigate("/login");
  }

  return (
    <header className="admin-header">
      <button
        className="menu-toggle"
        type="button"
        onClick={onMenuClick}
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
        aria-controls="admin-sidebar"
      >
        <Icon name="menu" />
      </button>
      <label className="admin-search">
        <Icon name="search" size={16} />
        <input type="search" placeholder="Search anything..." aria-label="Search dashboard" />
        <kbd>⌘ K</kbd>
      </label>
      <div className="header-actions">
        <button
          className="theme-toggle"
          type="button"
          aria-label="Dark theme"
          aria-pressed={isDarkTheme}
          title="Toggle dark theme"
          onClick={() => dispatch(toggleTheme())}
        >
          <span aria-hidden="true">☼</span><i aria-hidden="true" /><span aria-hidden="true">☾</span>
        </button>
        <button className="header-icon" aria-label="Notifications"><Icon name="bell" size={17} /><i /></button>
        <button className="header-icon calendar-icon" aria-label="Calendar"><Icon name="calendar" size={16} /></button>
        <button className="profile-button" type="button" onClick={handleLogout} aria-label="Log out" title="Log out">↪</button>
      </div>
    </header>
  );
}

export default AdminHeader;
