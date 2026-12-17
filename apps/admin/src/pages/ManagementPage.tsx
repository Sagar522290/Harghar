import { useEffect, useMemo, useState, type FormEvent } from "react";
import AdminLayout from "../components/AdminLayout";
import Icon from "../components/Icon";

export type ManagementKey = "reviews" | "messenger" | "devices" | "staff" | "settings" | "bi";

interface ManagementConfig {
  eyebrow: string;
  title: string;
  description: string;
  action: string;
  metrics: Array<{ label: string; value: string; tone: "orange" | "purple" | "green" }>;
  capabilities: string[];
  recentTitle: string;
  recent: Array<{ title: string; detail: string; state: string }>;
  fields: Array<{ label: string; type: "text" | "email" | "number" | "select"; options?: string[] }>;
}

const configs: Record<ManagementKey, ManagementConfig> = {
  reviews: {
    eyebrow: "Feedback",
    title: "Reviews & Feedback",
    description: "Moderate product reviews, respond to customers, and identify feedback that needs attention.",
    action: "New review",
    metrics: [
      { label: "Average rating", value: "4.6", tone: "orange" },
      { label: "Reviews", value: "1,284", tone: "purple" },
      { label: "Needs review", value: "18", tone: "green" },
    ],
    capabilities: ["Ratings overview", "Review moderation", "Customer replies", "Review quality flags"],
    recentTitle: "Recent feedback",
    recent: [
      { title: "Fast delivery and excellent quality", detail: "5 stars · Wireless speaker", state: "Published" },
      { title: "Chair arrived with a damaged leg", detail: "2 stars · Modern wooden chair", state: "Needs reply" },
      { title: "Great fit and comfortable", detail: "4 stars · Sports shoes", state: "Published" },
    ],
    fields: [
      { label: "Customer name", type: "text" },
      { label: "Product", type: "text" },
      { label: "Rating", type: "select", options: ["5 stars", "4 stars", "3 stars", "2 stars", "1 star"] },
    ],
  },
  messenger: {
    eyebrow: "Communication",
    title: "AI Messenger / WhatsApp Broadcast",
    description: "Create campaigns, manage reusable templates, and prepare customer messages for broadcast.",
    action: "New campaign",
    metrics: [
      { label: "Subscribers", value: "8,420", tone: "orange" },
      { label: "Sent this month", value: "12.8K", tone: "purple" },
      { label: "Delivery rate", value: "98.2%", tone: "green" },
    ],
    capabilities: ["WhatsApp broadcasts", "Message templates", "AI personalization", "Delivery tracking"],
    recentTitle: "Recent campaigns",
    recent: [
      { title: "Weekend festive offer", detail: "2,840 recipients · Scheduled", state: "Scheduled" },
      { title: "Order delivery update", detail: "184 recipients · Delivered", state: "Delivered" },
      { title: "New arrivals reminder", detail: "1,620 recipients · Draft", state: "Draft" },
    ],
    fields: [
      { label: "Campaign name", type: "text" },
      { label: "Audience", type: "select", options: ["All customers", "Recent buyers", "Inactive customers"] },
      { label: "Channel", type: "select", options: ["WhatsApp", "In-app message", "Both"] },
    ],
  },
  devices: {
    eyebrow: "Infrastructure",
    title: "Device Integration",
    description: "Pair and monitor business devices, printers, scanners, and payment terminals.",
    action: "Add device",
    metrics: [
      { label: "Connected", value: "6", tone: "orange" },
      { label: "Needs attention", value: "1", tone: "purple" },
      { label: "Print jobs", value: "248", tone: "green" },
    ],
    capabilities: ["Receipt printer setup", "Barcode scanner pairing", "Payment terminals", "Device health"],
    recentTitle: "Device status",
    recent: [
      { title: "Main counter printer", detail: "Receipt printer · Connected", state: "Online" },
      { title: "Warehouse scanner", detail: "Barcode scanner · Last seen 12 min ago", state: "Idle" },
      { title: "UPI terminal 02", detail: "Payment terminal · Signal unavailable", state: "Attention" },
    ],
    fields: [
      { label: "Device name", type: "text" },
      { label: "Device type", type: "select", options: ["Receipt printer", "Barcode scanner", "Payment terminal"] },
      { label: "Branch", type: "select", options: ["Main branch", "Warehouse", "North branch"] },
    ],
  },
  staff: {
    eyebrow: "Team",
    title: "Staff & Branch Management",
    description: "Organize branches, manage staff access, and assign operating roles across locations.",
    action: "Add staff",
    metrics: [
      { label: "Staff members", value: "24", tone: "orange" },
      { label: "Branches", value: "3", tone: "purple" },
      { label: "Pending invites", value: "2", tone: "green" },
    ],
    capabilities: ["Branch directory", "Staff invitations", "Roles and permissions", "Branch assignments"],
    recentTitle: "Team activity",
    recent: [
      { title: "Asha Sharma joined Operations", detail: "Branch manager · Main branch", state: "Active" },
      { title: "Rohan Mehta updated permissions", detail: "Inventory role · Warehouse", state: "Updated" },
      { title: "Invitation sent to Neha Gupta", detail: "Sales role · North branch", state: "Pending" },
    ],
    fields: [
      { label: "Staff name", type: "text" },
      { label: "Email address", type: "email" },
      { label: "Role", type: "select", options: ["Admin", "Branch manager", "Inventory", "Sales"] },
    ],
  },
  settings: {
    eyebrow: "Configuration",
    title: "Settings",
    description: "Configure business profile, currency, notifications, taxes, and administrator preferences.",
    action: "Save settings",
    metrics: [
      { label: "Currency", value: "INR", tone: "orange" },
      { label: "Tax rate", value: "18%", tone: "purple" },
      { label: "Notifications", value: "Enabled", tone: "green" },
    ],
    capabilities: ["Business profile", "Tax and currency", "Notification preferences", "Admin preferences"],
    recentTitle: "Configuration activity",
    recent: [
      { title: "GST profile updated", detail: "Tax configuration · Today", state: "Updated" },
      { title: "Low-stock notification enabled", detail: "Notification preference · Yesterday", state: "Enabled" },
      { title: "Invoice prefix changed", detail: "System setting · 3 days ago", state: "Updated" },
    ],
    fields: [
      { label: "Business name", type: "text" },
      { label: "Currency", type: "select", options: ["INR", "USD", "EUR"] },
      { label: "Default tax", type: "number" },
    ],
  },
  bi: {
    eyebrow: "Intelligence",
    title: "AI Business Intelligence & Forecasting",
    description: "Explore trends, forecast demand, and review AI-generated recommendations for the business.",
    action: "Generate report",
    metrics: [
      { label: "Forecast accuracy", value: "94%", tone: "orange" },
      { label: "Demand increase", value: "+18%", tone: "purple" },
      { label: "AI insights", value: "12", tone: "green" },
    ],
    capabilities: ["Sales forecasting", "Demand prediction", "Trend analysis", "AI recommendations"],
    recentTitle: "Latest insights",
    recent: [
      { title: "Electronics demand will rise", detail: "Predicted +24% over the next 30 days", state: "High confidence" },
      { title: "Restock smart watches", detail: "Stock covers only 8 days of demand", state: "Action needed" },
      { title: "Weekend conversion trend", detail: "Friday and Saturday show stronger growth", state: "Opportunity" },
    ],
    fields: [
      { label: "Forecast period", type: "select", options: ["Next 7 days", "Next 30 days", "Next quarter"] },
      { label: "Category", type: "select", options: ["All categories", "Electronics", "Fashion", "Furniture"] },
      { label: "Minimum confidence", type: "select", options: ["Any", "High", "Very high"] },
    ],
  },
};

interface ManagementPageProps {
  moduleKey: ManagementKey;
}

function ManagementPage({ moduleKey }: ManagementPageProps) {
  const config = configs[moduleKey];
  const [formOpen, setFormOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [notice, setNotice] = useState("");
  const [entries, setEntries] = useState(() => {
    try {
      const saved = window.localStorage.getItem(`harghar-admin-${moduleKey}`);
      return saved ? JSON.parse(saved) as Array<{ title: string; detail: string; state: string }> : config.recent;
    } catch {
      return config.recent;
    }
  });

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(`harghar-admin-${moduleKey}`);
      setEntries(saved ? JSON.parse(saved) : config.recent);
    } catch {
      setEntries(config.recent);
    }
    setSearch("");
    setNotice("");
    setFormOpen(false);
  }, [moduleKey]);

  useEffect(() => {
    if (!formOpen) return;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setFormOpen(false);
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [formOpen]);

  const visibleEntries = useMemo(
    () => entries.filter((item) => `${item.title} ${item.detail} ${item.state}`.toLowerCase().includes(search.toLowerCase())),
    [entries, search],
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const title = String(form.get(config.fields[0].label) || "").trim();
    if (!title) return;
    const nextEntries = [
      { title, detail: "Recently updated · Just now", state: "New" },
      ...entries,
    ];
    setEntries(nextEntries);
    try {
      window.localStorage.setItem(`harghar-admin-${moduleKey}`, JSON.stringify(nextEntries));
    } catch {
      // The workspace remains usable when browser storage is unavailable.
    }
    setNotice(`${config.action.replace(/^(New |Add |Save |Generate )/, "")} completed successfully.`);
    setFormOpen(false);
  }

  return (
    <AdminLayout>
      <div className="dashboard-title management-heading">
        <div className="dashboard-heading">
          <div className="dashboard-eyebrow">{config.eyebrow}</div>
          <h1>{config.title}</h1>
          <p>{config.description}</p>
        </div>
        <button className="inventory-add" type="button" onClick={() => setFormOpen(true)}>
          <span>+</span> {config.action}
        </button>
      </div>

      <section className="pricing-summary management-summary" aria-label={`${config.title} overview`}>
        {config.metrics.map((metric) => (
          <article className="panel" key={metric.label}>
            <span className={`pricing-summary-icon ${metric.tone}`}><Icon name={moduleKey === "staff" ? "customers" : "trend"} size={18} /></span>
            <div><strong>{metric.value}</strong><p>{metric.label}</p></div>
          </article>
        ))}
      </section>

      {notice && <div className="inventory-message" role="status">{notice}</div>}

      <div className="management-grid">
        <section className="panel management-activity">
          <div className="management-toolbar">
            <div><h2>{config.recentTitle}</h2><p>Recent workspace activity</p></div>
            <label className="management-search">
              <Icon name="search" size={15} />
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search" aria-label={`Search ${config.title}`} />
            </label>
          </div>
          {visibleEntries.length === 0 ? (
            <div className="management-empty">No matching activity found.</div>
          ) : (
            <div className="management-list">
              {visibleEntries.map((item, index) => (
                <article key={`${item.title}-${index}`}>
                  <span className="management-list-icon"><Icon name={moduleKey === "devices" ? "components" : "badge"} size={16} /></span>
                  <div><strong>{item.title}</strong><p>{item.detail}</p></div>
                  <span className={`management-state state-${item.state.toLowerCase().replace(/\s+/g, "-")}`}>{item.state}</span>
                </article>
              ))}
            </div>
          )}
        </section>

        <aside className="panel management-capabilities">
          <h2>Workspace capabilities</h2>
          <p>Configured tools for this module</p>
          <div>
            {config.capabilities.map((capability) => (
              <span key={capability}><i>✓</i>{capability}</span>
            ))}
          </div>
        </aside>
      </div>

      {formOpen && (
        <div className="inventory-modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setFormOpen(false)}>
          <section className="inventory-modal management-modal" role="dialog" aria-modal="true" aria-labelledby="management-form-title">
            <div className="inventory-modal-header">
              <div><span>{config.eyebrow}</span><h2 id="management-form-title">{config.action}</h2></div>
              <button type="button" onClick={() => setFormOpen(false)} aria-label="Close">×</button>
            </div>
            <form className="inventory-form" onSubmit={handleSubmit}>
              {config.fields.map((field) => (
                <label key={field.label}>
                  {field.label}
                  {field.type === "select" ? (
                    <select name={field.label} defaultValue={field.options?.[0]} required>
                      {field.options?.map((option) => <option key={option}>{option}</option>)}
                    </select>
                  ) : (
                    <input name={field.label} type={field.type} required />
                  )}
                </label>
              ))}
              <div className="inventory-modal-actions">
                <button type="button" onClick={() => setFormOpen(false)}>Cancel</button>
                <button className="primary" type="submit">{config.action}</button>
              </div>
            </form>
          </section>
        </div>
      )}
    </AdminLayout>
  );
}

export default ManagementPage;
