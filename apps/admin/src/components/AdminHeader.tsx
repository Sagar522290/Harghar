import { useEffect, useRef, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { toggleTheme } from "../redux/store";
import { clearAuth } from "../api/client";
import { sideGroups } from "../data/dashboardData";
import Icon from "./Icon";

interface AdminHeaderProps {
  menuOpen: boolean;
  onMenuClick: () => void;
}

function AdminHeader({ menuOpen, onMenuClick }: AdminHeaderProps) {
  const dispatch = useAppDispatch();
  const isDarkTheme = useAppSelector((state) => state.theme.mode === "dark");
  const navigate = useNavigate();
  const searchRef = useRef<HTMLInputElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [notificationsRead, setNotificationsRead] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDate, setSelectedDate] = useState(() => new Date());

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchRef.current?.focus();
      }
      if (event.key === "Escape") {
        setNotificationsOpen(false);
        setCalendarOpen(false);
        searchRef.current?.blur();
      }
    };
    const handleOutsideClick = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setNotificationsOpen(false);
        setCalendarOpen(false);
      }
    };
    window.addEventListener("keydown", handleShortcut);
    window.addEventListener("mousedown", handleOutsideClick);
    return () => {
      window.removeEventListener("keydown", handleShortcut);
      window.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = searchQuery.trim().toLowerCase();
    if (!query) return;
    const match = sideGroups
      .flatMap((group) => group.items)
      .find((item) => item.label.toLowerCase().includes(query));
    if (match) {
      navigate(match.path);
      setSearchQuery("");
    }
  }

  const searchMatches = searchQuery.trim()
    ? sideGroups.flatMap((group) => group.items).filter((item) =>
        item.label.toLowerCase().includes(searchQuery.trim().toLowerCase()),
      ).slice(0, 5)
    : [];

  const monthLabel = new Intl.DateTimeFormat("en-IN", { month: "long", year: "numeric" }).format(selectedDate);
  const dateLabel = new Intl.DateTimeFormat("en-IN", { weekday: "short", day: "2-digit", month: "short" }).format(selectedDate);
  const monthStart = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1);
  const monthEnd = new Date(selectedDate.getFullYear(), selectedDate.getMonth() + 1, 0);
  const days = Array.from({ length: monthEnd.getDate() }, (_, index) => index + 1);
  const firstWeekday = monthStart.getDay();

  function moveMonth(amount: number) {
    setSelectedDate((current) => new Date(current.getFullYear(), current.getMonth() + amount, 1));
  }

  function handleLogout() {
    clearAuth();
    navigate("/login");
  }

  return (
    <header className="admin-header" ref={headerRef}>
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
      <form className="admin-search" role="search" onSubmit={handleSearch}>
        <Icon name="search" size={16} />
        <input
          ref={searchRef}
          type="search"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          placeholder="Search anything..."
          aria-label="Search dashboard"
        />
        <kbd>⌘ K</kbd>
        {searchMatches.length > 0 && (
          <div className="search-results" role="listbox" aria-label="Search results">
            {searchMatches.map((item) => (
              <button
                type="button"
                key={item.path}
                role="option"
                aria-selected="false"
                onClick={() => {
                  navigate(item.path);
                  setSearchQuery("");
                  searchRef.current?.blur();
                }}
              >
                <Icon name={item.icon} size={14} />
                <span>{item.label}</span>
                <small>Go</small>
              </button>
            ))}
          </div>
        )}
      </form>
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
        <div className="notification-menu">
          <button
            className="header-icon"
            type="button"
            aria-label="Notifications"
            aria-expanded={notificationsOpen}
            onClick={() => {
              setNotificationsOpen((open) => !open);
              setCalendarOpen(false);
            }}
          >
            <Icon name="bell" size={17} />{!notificationsRead && <i />}
          </button>
          {notificationsOpen && (
            <div className="notification-popover">
              <div className="notification-header">
                <strong>Notifications</strong>
                <button type="button" onClick={() => setNotificationsRead(true)}>Mark all read</button>
              </div>
              <button className="notification-item" type="button" onClick={() => { setNotificationsOpen(false); navigate("/admin/orders"); }}>
                <span className="notification-dot orange" />
                <div><strong>3 new orders need review</strong><small>Order activity · 8 min ago</small></div>
              </button>
              <button className="notification-item" type="button" onClick={() => { setNotificationsOpen(false); navigate("/admin/products"); }}>
                <span className="notification-dot green" />
                <div><strong>Inventory report is ready</strong><small>Stock summary · 1 hour ago</small></div>
              </button>
            </div>
          )}
        </div>
        <div className="calendar-menu">
          <button
            className="header-icon calendar-icon"
            type="button"
            aria-label="Calendar"
            aria-expanded={calendarOpen}
            onClick={() => {
              setCalendarOpen((open) => !open);
              setNotificationsOpen(false);
            }}
          >
            <Icon name="calendar" size={16} />
          </button>
          {calendarOpen && (
            <div className="calendar-popover">
              <div className="calendar-header">
                <strong>{monthLabel}</strong>
                <div>
                  <button type="button" onClick={() => moveMonth(-1)} aria-label="Previous month">‹</button>
                  <button type="button" onClick={() => moveMonth(1)} aria-label="Next month">›</button>
                </div>
              </div>
              <div className="calendar-weekdays">
                {["S", "M", "T", "W", "T", "F", "S"].map((day, index) => <span key={`${day}-${index}`}>{day}</span>)}
              </div>
              <div className="calendar-grid">
                {Array.from({ length: firstWeekday }, (_, index) => <span key={`blank-${index}`} />)}
                {days.map((day) => {
                  const isSelected = day === selectedDate.getDate();
                  const isToday = day === new Date().getDate() &&
                    selectedDate.getMonth() === new Date().getMonth() &&
                    selectedDate.getFullYear() === new Date().getFullYear();
                  return (
                    <button
                      type="button"
                      className={`${isSelected ? "selected" : ""} ${isToday ? "today" : ""}`}
                      key={day}
                      onClick={() => setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth(), day))}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
              <div className="calendar-selected">
                <span>Selected date</span>
                <strong>{dateLabel}</strong>
              </div>
            </div>
          )}
        </div>
        <div className="profile-menu">
          <button className="profile-button" type="button" aria-label="Open admin profile menu" title="Admin profile">A</button>
          <div className="profile-popover">
            <strong>HarGhar Admin</strong>
            <span>Administrator</span>
            <button type="button" onClick={handleLogout}>Log out</button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default AdminHeader;
