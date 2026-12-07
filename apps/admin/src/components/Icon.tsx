export type IconName =
  | "dashboard"
  | "product"
  | "orders"
  | "customers"
  | "chat"
  | "calendar"
  | "mail"
  | "page"
  | "blog"
  | "shield"
  | "components"
  | "table"
  | "chart"
  | "map"
  | "badge"
  | "settings"
  | "search"
  | "menu"
  | "bell"
  | "bag"
  | "trend"
  | "download"
  | "chevron";

const iconPaths: Record<IconName, string> = {
  dashboard: "M3 3h8v8H3zM13 3h8v5h-8zM13 10h8v11h-8zM3 13h8v8H3z",
  product: "m12 3 9 5-9 5-9-5 9-5ZM3 8v9l9 5 9-5V8M12 13v9",
  orders: "M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 1.9-1.5L22 8H5M10 21h.01M18 21h.01",
  customers: "M16 20v-1.5a4.5 4.5 0 0 0-4.5-4.5h-4A4.5 4.5 0 0 0 3 18.5V20M9.5 10a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM17 3.2a3.5 3.5 0 0 1 0 6.8M17 14h.5a4.5 4.5 0 0 1 4.5 4.5V20",
  chat: "M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z",
  calendar: "M7 3v4M17 3v4M4 9h16M5 5h14a1 1 0 0 1 1 1v14H4V6a1 1 0 0 1 1-1ZM8 13h3M8 17h3",
  mail: "M3 5h18v14H3zM3 6l9 7 9-7",
  page: "M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7",
  blog: "M4 5h16v14H4zM8 9h8M8 13h8M8 17h5",
  shield: "M12 3 20 6v6c0 5-3.4 8-8 10-4.6-2-8-5-8-10V6zM8.5 12l2.3 2.3 4.8-4.8",
  components: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  table: "M3 4h18v16H3zM3 10h18M9 4v16M15 4v16",
  chart: "M4 19V5M4 19h17M7 15l4-5 4 3 6-7",
  map: "M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0ZM12 10a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  badge: "M12 3 15 5l4-.2.2 4 2 3.2-2 3.2-.2 4-4-.2-3 2-3-2-4 .2-.2-4-2-3.2 2-3.2.2-4L9 5zM9 12l2 2 4-4",
  settings: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.7 2.9-.2-.1a1.7 1.7 0 0 0-1.9.2l-.2.1h-3.4l-.1-.2a1.7 1.7 0 0 0-1.6-1l-.2.1-2.9-1.7.1-.2a1.7 1.7 0 0 0-.2-1.9l-.1-.2v-3.4l.2-.1a1.7 1.7 0 0 0 1-1.6l-.1-.2 1.7-2.9.2.1a1.7 1.7 0 0 0 1.9-.2l.2-.1h3.4l.1.2a1.7 1.7 0 0 0 1.6 1l.2-.1 2.9 1.7-.1.2a1.7 1.7 0 0 0 .2 1.9l.1.2v3.4z",
  search: "m20 20-4-4M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Z",
  menu: "M4 6h16M4 12h16M4 18h16",
  bell: "M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4",
  bag: "M5 8h14l1 13H4L5 8ZM9 8V6a3 3 0 0 1 6 0v2",
  trend: "m3 17 6-6 4 4 8-9M15 6h6v6",
  download: "M12 3v12M7 10l5 5 5-5M4 20h16",
  chevron: "m7 10 5 5 5-5",
};

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={iconPaths[name]} />
    </svg>
  );
}

export default Icon;
