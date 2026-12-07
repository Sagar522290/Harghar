import type { IconName } from "../components/Icon";

export interface SideNavItem {
  label: string;
  icon: IconName;
  badge?: string;
}

export interface SideNavGroup {
  title?: string;
  items: SideNavItem[];
}

export const sideGroups: SideNavGroup[] = [
  { items: [{ label: "Dashboard", icon: "dashboard" }] },
  { items: [{ label: "Products", icon: "product" }, { label: "Orders", icon: "orders" }, { label: "Customers", icon: "customers" }] },
  { title: "Apps & Pages", items: [{ label: "Chat", icon: "chat" }, { label: "Calendar", icon: "calendar" }, { label: "Email", icon: "mail" }, { label: "Pages", icon: "page" }, { label: "Blog", icon: "blog" }, { label: "Authentication", icon: "shield" }] },
  { title: "Components", items: [{ label: "UI Components", icon: "components" }, { label: "Extended UI", icon: "components" }, { label: "Icons", icon: "badge" }] },
  { title: "Forms & Tables", items: [{ label: "Form Elements", icon: "page" }, { label: "Table", icon: "table" }] },
  { title: "Charts & Maps", items: [{ label: "Charts", icon: "chart" }, { label: "Maps", icon: "map" }] },
  { title: "Others", items: [{ label: "Badge", icon: "badge", badge: "3" }, { label: "Multi Level", icon: "settings" }] },
];

export interface Stat {
  label: string;
  value: string;
  change: string;
  note: string;
  icon: IconName;
  tone: "orange" | "purple" | "green";
}

export const stats: Stat[] = [
  { label: "Total Orders", value: "42,750", change: "+5.6%", note: "Increase in sales last week", icon: "bag", tone: "orange" },
  { label: "Total Customers", value: "82,365", change: "+1.5%", note: "Total visitors decreased by", icon: "customers", tone: "purple" },
  { label: "Unique Customers", value: "18,642", change: "+3.1%", note: "Increase last week", icon: "customers", tone: "green" },
  { label: "Total Sales", value: "$50,354", change: "+5.4%", note: "Revenue increase this month", icon: "trend", tone: "orange" },
];

export const sellers = [
  { name: "Shoes For Man", sku: "PRD0211", emoji: "👟", tone: "blue", sale: "+18%" },
  { name: "Chair", sku: "PRD0206", emoji: "🪑", tone: "sand", sale: "+40%" },
  { name: "Smart Watch", sku: "PRD0208", emoji: "⌚", tone: "lavender", sale: "+30%" },
  { name: "Trendy Ladies Purse", sku: "PRD0212", emoji: "👜", tone: "rose", sale: "+15%" },
  { name: "Bluetooth Speaker", sku: "PRD0212", emoji: "🔊", tone: "mint", sale: "+12.5%" },
];

export const orders = [
  { id: "#359874", item: "Running Shoes", emoji: "👟", qty: "×1", price: "$120.00", total: "$120.00", status: "Confirmed" },
  { id: "#359875", item: "Modern Wooden Chair", emoji: "🪑", qty: "×3", price: "$25.00", total: "$75.00", status: "Shipped" },
  { id: "#359876", item: "Smart Watch", emoji: "⌚", qty: "×1", price: "$85.00", total: "$85.00", status: "Processing" },
];

export const products = [
  { name: "Leather Jacket", category: "Fashion", emoji: "🧥", tone: "rose", price: "$120", sales: "22K Sales" },
  { name: "Modern Wooden Chair", category: "Furniture", emoji: "🪑", tone: "sand", price: "$50", sales: "14K Sales" },
  { name: "Foundation Makeup", category: "Beauty & Health", emoji: "💄", tone: "pink", price: "$30", sales: "18K Sales" },
  { name: "Bluetooth Speaker", category: "Electronics", emoji: "🔊", tone: "blue", price: "$20", sales: "30K Sales" },
];
