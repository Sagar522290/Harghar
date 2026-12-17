import { useState } from "react";
import Icon from "./Icon";
import { useNavigate } from "react-router-dom";
import type { Order } from "../api/client";

interface RecentOrdersProps {
  orders: Order[];
  loading?: boolean;
}

function RecentOrders({ orders, loading }: RecentOrdersProps) {
  const navigate = useNavigate();
  const [status, setStatus] = useState("All");
  const visibleOrders = status === "All"
    ? orders
    : orders.filter((order) => order.status.toLowerCase() === status.toLowerCase());

  function downloadReport() {
    const header = ["Order ID", "Product", "Quantity", "Price", "Total", "Status"];
    const rows = visibleOrders.map((order) => [
      `#${order._id.slice(-8).toUpperCase()}`,
      order.items.map((item) => item.name).join("; "),
      order.items.reduce((sum, item) => sum + item.quantity, 0),
      order.items.map((item) => item.unitPrice).join("; "),
      order.total,
      order.status,
    ]);
    const csv = [header, ...rows].map((row) => row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "recent-orders.csv";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 0);
  }

  return (
    <section className="panel recent-panel">
      <div className="panel-title">
        <div>
          <h2>Recent Orders</h2>
          <p>Latest activity from your store</p>
        </div>
        <div className="order-actions">
          <button type="button" onClick={downloadReport}><Icon name="download" size={13} /> Download report</button>
          <select
            className="order-status-filter"
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            aria-label="Filter orders by status"
          >
            <option>All</option>
            <option>Pending</option>
            <option>Confirmed</option>
            <option>Processing</option>
            <option>Shipped</option>
            <option>Delivered</option>
            <option>Cancelled</option>
          </select>
        </div>
      </div>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Order ID</th><th>Product</th><th>Qty</th><th>Price</th><th>Total Price</th><th>Status</th><th>Action</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={7}>Loading orders...</td></tr>
            ) : visibleOrders.length === 0 ? (
              <tr><td colSpan={7}>No orders found for this period.</td></tr>
            ) : visibleOrders.slice(0, 8).map((order) => (
              <tr key={order._id}>
                <td>#{order._id.slice(-8).toUpperCase()}</td>
                <td><span className="table-product"><i>{order.items[0]?.name.slice(0, 1) || "O"}</i>{order.items.map((item) => item.name).join(", ")}</span></td>
                <td>{order.items.reduce((sum, item) => sum + item.quantity, 0)}</td>
                <td>{order.items.map((item) => `₹${item.unitPrice}`).join(", ")}</td>
                <td>₹{Number(order.total).toLocaleString("en-IN")}</td>
                <td><span className={`order-status ${order.status.toLowerCase()}`}>{order.status}</span></td>
                <td><button className="row-action" type="button" aria-label={`View order ${order._id}`} onClick={() => navigate("/admin/orders")}>↗</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default RecentOrders;
