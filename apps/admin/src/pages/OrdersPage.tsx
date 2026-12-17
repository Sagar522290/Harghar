import { useEffect, useState } from "react";
import AdminLayout from "../components/AdminLayout";
import Icon from "../components/Icon";
import {
  ApiError,
  listAdminOrders,
  updateAdminOrder,
  type Order,
} from "../api/client";

const statuses: Order["status"][] = ["pending", "confirmed", "processing", "shipped", "delivered", "cancelled"];

function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [status, setStatus] = useState("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  async function load(nextStatus = status, nextSearch = search) {
    setLoading(true);
    try {
      const result = await listAdminOrders(nextStatus, nextSearch);
      setOrders(result.data);
    } catch (error) {
      setMessage(error instanceof ApiError ? error.message : "Unable to load orders.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { void load("all", ""); }, []);

  async function changeStatus(order: Order, nextStatus: Order["status"]) {
    setSaving(true);
    setMessage("");
    try {
      const result = await updateAdminOrder(order._id, nextStatus);
      setOrders((current) => current.map((item) => item._id === order._id ? result.data : item));
      setSelected((current) => current?._id === order._id ? result.data : current);
      await load(status, search);
    } catch (error) {
      setMessage(error instanceof ApiError ? error.message : "Unable to update order.");
    } finally {
      setSaving(false);
    }
  }

  const pendingCount = orders.filter((order) => order.status === "pending").length;
  const inTransitCount = orders.filter((order) => ["confirmed", "processing", "shipped"].includes(order.status)).length;
  const deliveredCount = orders.filter((order) => order.status === "delivered").length;
  const revenue = orders.reduce((sum, order) => sum + Number(order.total || 0), 0);

  return (
    <AdminLayout>
      <div className="dashboard-title orders-heading">
        <div className="dashboard-heading">
          <div className="dashboard-eyebrow">Fulfilment</div>
          <h1>Orders & Delivery</h1>
          <p>Track orders, update fulfilment, and manage delivery status.</p>
        </div>
      </div>

      <section className="pricing-summary orders-summary" aria-label="Order overview">
        <article className="panel">
          <span className="pricing-summary-icon orange"><Icon name="orders" size={18} /></span>
          <div><strong>{pendingCount}</strong><p>Awaiting action</p></div>
        </article>
        <article className="panel">
          <span className="pricing-summary-icon purple"><Icon name="trend" size={18} /></span>
          <div><strong>{inTransitCount}</strong><p>In fulfilment</p></div>
        </article>
        <article className="panel">
          <span className="pricing-summary-icon green"><Icon name="bag" size={18} /></span>
          <div><strong>{deliveredCount}</strong><p>Delivered</p></div>
        </article>
        <article className="panel">
          <span className="pricing-summary-icon green"><Icon name="badge" size={18} /></span>
          <div><strong>₹{revenue.toLocaleString("en-IN")}</strong><p>Order value</p></div>
        </article>
      </section>

      {message && <div className="inventory-message" role="status">{message}</div>}

      <section className="panel pricing-panel orders-panel">
        <div className="pricing-toolbar orders-toolbar">
          <label className="inventory-search">
            <Icon name="search" size={16} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              onKeyDown={(event) => event.key === "Enter" && void load(status, event.currentTarget.value)}
              placeholder="Search customer or order"
              aria-label="Search orders"
            />
          </label>
          <select
            value={status}
            onChange={(event) => {
              const next = event.target.value;
              setStatus(next);
              void load(next, search);
            }}
            aria-label="Filter by order status"
          >
            <option value="all">All statuses</option>
            {statuses.map((item) => <option key={item} value={item}>{item[0].toUpperCase() + item.slice(1)}</option>)}
          </select>
        </div>

        {loading ? (
          <div className="inventory-empty">Loading orders...</div>
        ) : orders.length === 0 ? (
          <div className="inventory-empty">
            <span>📦</span>
            <h2>No orders found</h2>
            <p>Orders created by customers will appear here.</p>
          </div>
        ) : (
          <div className="inventory-table-scroll">
            <table className="inventory-table orders-table">
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Customer</th>
                  <th>Destination</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th aria-label="Actions" />
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order._id}>
                    <td>
                      <div className="order-id">#{order._id.slice(-8).toUpperCase()}</div>
                      <div className="order-date">{new Date(order.createdAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}</div>
                    </td>
                    <td>
                      <strong className="order-customer">{order.user?.name || order.shippingAddress.name}</strong>
                      <span className="order-email">{order.user?.email || order.shippingAddress.phone}</span>
                    </td>
                    <td>
                      <strong className="order-city">{order.shippingAddress.city}</strong>
                      <span className="order-email">{order.shippingAddress.postalCode}</span>
                    </td>
                    <td>{order.items.reduce((sum, item) => sum + item.quantity, 0)} items</td>
                    <td><strong className="pricing-sale">₹{Number(order.total).toLocaleString("en-IN")}</strong></td>
                    <td><span className={`order-status-badge ${order.status}`}>{order.status}</span></td>
                    <td>
                      <button className="pricing-edit" type="button" onClick={() => setSelected(order)}>View</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {selected && (
        <div className="inventory-modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setSelected(null)}>
          <section className="inventory-modal order-detail-modal" role="dialog" aria-modal="true" aria-labelledby="order-detail-title">
            <div className="inventory-modal-header">
              <div>
                <span>Order #{selected._id.slice(-8).toUpperCase()}</span>
                <h2 id="order-detail-title">{selected.shippingAddress.name}</h2>
              </div>
              <button type="button" onClick={() => setSelected(null)} aria-label="Close">×</button>
            </div>
            <div className="order-detail">
              <div className="order-detail-section">
                <h3>Delivery address</h3>
                <p>{selected.shippingAddress.street}</p>
                <p>{selected.shippingAddress.city}, {selected.shippingAddress.postalCode}</p>
                <p>{selected.shippingAddress.country}</p>
                <p>{selected.shippingAddress.phone}</p>
              </div>
              <div className="order-detail-section">
                <h3>Order items</h3>
                {selected.items.map((item, index) => (
                  <div className="order-item-row" key={`${item.name}-${index}`}>
                    <span>{item.quantity}× {item.name}</span>
                    <strong>₹{(item.quantity * item.unitPrice).toLocaleString("en-IN")}</strong>
                  </div>
                ))}
                <div className="order-total-row"><span>Total</span><strong>₹{Number(selected.total).toLocaleString("en-IN")}</strong></div>
              </div>
              <div className="order-detail-section">
                <h3>Fulfilment status</h3>
                <select
                  className="order-status-select"
                  value={selected.status}
                  onChange={(event) => void changeStatus(selected, event.target.value as Order["status"])}
                  disabled={saving}
                  aria-label="Update fulfilment status"
                >
                  {statuses.map((item) => <option key={item} value={item}>{item[0].toUpperCase() + item.slice(1)}</option>)}
                </select>
              </div>
            </div>
          </section>
        </div>
      )}
    </AdminLayout>
  );
}

export default OrdersPage;
