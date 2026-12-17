import { useEffect, useState } from "react";
import AdminLayout from "../components/AdminLayout";
import Icon from "../components/Icon";
import {
  ApiError,
  listAdminCustomers,
  listReturnRequests,
  updateReturnRequest,
  type Customer,
  type ReturnRequest,
} from "../api/client";

function CustomersPage() {
  const [tab, setTab] = useState<"customers" | "returns">("customers");
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [returns, setReturns] = useState<ReturnRequest[]>([]);
  const [search, setSearch] = useState("");
  const [returnStatus, setReturnStatus] = useState("all");
  const [selected, setSelected] = useState<ReturnRequest | null>(null);
  const [refundAmount, setRefundAmount] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  async function loadCustomers(nextSearch = search) {
    setLoading(true);
    try {
      const result = await listAdminCustomers(nextSearch);
      setCustomers(result.data);
    } catch (error) {
      setMessage(error instanceof ApiError ? error.message : "Unable to load customers.");
    } finally {
      setLoading(false);
    }
  }

  async function loadReturns(nextStatus = returnStatus) {
    setLoading(true);
    try {
      const result = await listReturnRequests(nextStatus);
      setReturns(result.data);
    } catch (error) {
      setMessage(error instanceof ApiError ? error.message : "Unable to load return requests.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void Promise.all([loadCustomers(""), loadReturns("all")]);
  }, []);

  async function switchTab(nextTab: "customers" | "returns") {
    setTab(nextTab);
    setMessage("");
    if (nextTab === "returns") await loadReturns("all");
    else await loadCustomers(search);
  }

  function openReturn(request: ReturnRequest) {
    setSelected(request);
    setRefundAmount(String(request.returnRequest.refundAmount || request.total));
    setNotes(request.returnRequest.notes || "");
  }

  async function processReturn(status: "approved" | "rejected" | "refunded") {
    if (!selected) return;
    const amount = Number(refundAmount);
    if (status === "refunded" && (!Number.isFinite(amount) || amount < 0)) {
      setMessage("Enter a valid refund amount.");
      return;
    }
    setSaving(true);
    setMessage("");
    try {
      const result = await updateReturnRequest(selected._id, status, amount, notes);
      setReturns((current) => current.map((item) => item._id === selected._id ? result.data : item));
      setSelected(result.data);
    } catch (error) {
      setMessage(error instanceof ApiError ? error.message : "Unable to process return.");
    } finally {
      setSaving(false);
    }
  }

  const activeReturns = returns.filter((item) => item.returnRequest.status === "requested").length;
  const refundedValue = returns
    .filter((item) => item.returnRequest.status === "refunded")
    .reduce((sum, item) => sum + Number(item.returnRequest.refundAmount || 0), 0);

  return (
    <AdminLayout>
      <div className="dashboard-title customers-heading">
        <div className="dashboard-heading">
          <div className="dashboard-eyebrow">Relationships</div>
          <h1>Customer & Return / Refund</h1>
          <p>Review customers, order activity, and after-sales requests.</p>
        </div>
      </div>

      <section className="pricing-summary customers-summary" aria-label="Customer overview">
        <article className="panel">
          <span className="pricing-summary-icon purple"><Icon name="customers" size={18} /></span>
          <div><strong>{customers.length}</strong><p>Customer accounts</p></div>
        </article>
        <article className="panel">
          <span className="pricing-summary-icon orange"><Icon name="orders" size={18} /></span>
          <div><strong>{activeReturns}</strong><p>Returns awaiting review</p></div>
        </article>
        <article className="panel">
          <span className="pricing-summary-icon green"><Icon name="badge" size={18} /></span>
          <div><strong>₹{refundedValue.toLocaleString("en-IN")}</strong><p>Refunded value</p></div>
        </article>
      </section>

      <div className="customer-tabs" role="tablist" aria-label="Customer module sections">
        <button type="button" className={tab === "customers" ? "active" : ""} onClick={() => void switchTab("customers")} role="tab">Customers</button>
        <button type="button" className={tab === "returns" ? "active" : ""} onClick={() => void switchTab("returns")} role="tab">Returns & Refunds</button>
      </div>

      {message && <div className="inventory-message" role="status">{message}</div>}

      {tab === "customers" ? (
        <section className="panel pricing-panel customers-panel">
          <div className="pricing-toolbar customers-toolbar">
            <label className="inventory-search">
              <Icon name="search" size={16} />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                onKeyDown={(event) => event.key === "Enter" && void loadCustomers(event.currentTarget.value)}
                placeholder="Search customer name or email"
                aria-label="Search customers"
              />
            </label>
          </div>
          {loading ? (
            <div className="inventory-empty">Loading customers...</div>
          ) : customers.length === 0 ? (
            <div className="inventory-empty">
              <span>👥</span>
              <h2>No customers found</h2>
              <p>Registered customer accounts will appear here.</p>
            </div>
          ) : (
            <div className="inventory-table-scroll">
              <table className="inventory-table customers-table">
                <thead>
                  <tr><th>Customer</th><th>Joined</th><th>Orders</th><th>Total spent</th><th>Last order</th></tr>
                </thead>
                <tbody>
                  {customers.map((customer) => (
                    <tr key={customer.id}>
                      <td>
                        <div className="customer-name"><span>{customer.name.slice(0, 1).toUpperCase()}</span><div><strong>{customer.name}</strong><small>{customer.email}</small></div></div>
                      </td>
                      <td>{new Date(customer.createdAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}</td>
                      <td><span className="customer-order-count">{customer.orderCount}</span></td>
                      <td><strong className="pricing-sale">₹{Number(customer.spent).toLocaleString("en-IN")}</strong></td>
                      <td>{customer.lastOrderAt ? new Date(customer.lastOrderAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "No orders"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      ) : (
        <section className="panel pricing-panel customers-panel">
          <div className="pricing-toolbar customers-toolbar">
            <span className="customer-request-count">{returns.length} requests</span>
            <select
              value={returnStatus}
              onChange={(event) => {
                setReturnStatus(event.target.value);
                void loadReturns(event.target.value);
              }}
              aria-label="Filter return status"
            >
              <option value="all">All requests</option>
              <option value="requested">Requested</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
              <option value="refunded">Refunded</option>
            </select>
          </div>
          {loading ? (
            <div className="inventory-empty">Loading requests...</div>
          ) : returns.length === 0 ? (
            <div className="inventory-empty">
              <span>↩️</span>
              <h2>No return requests</h2>
              <p>Return and refund requests will appear here.</p>
            </div>
          ) : (
            <div className="inventory-table-scroll">
              <table className="inventory-table customers-table">
                <thead>
                  <tr><th>Order</th><th>Customer</th><th>Reason</th><th>Refund</th><th>Status</th><th aria-label="Actions" /></tr>
                </thead>
                <tbody>
                  {returns.map((request) => (
                    <tr key={request._id}>
                      <td><strong className="order-id">#{request._id.slice(-8).toUpperCase()}</strong></td>
                      <td>{request.user?.name || request.shippingAddress.name}</td>
                      <td><span className="return-reason">{request.returnRequest.reason}</span></td>
                      <td><strong>₹{Number(request.returnRequest.status === "refunded" ? request.returnRequest.refundAmount : request.total).toLocaleString("en-IN")}</strong></td>
                      <td><span className={`return-status ${request.returnRequest.status}`}>{request.returnRequest.status}</span></td>
                      <td><button className="pricing-edit" type="button" onClick={() => openReturn(request)}>Review</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}

      {selected && (
        <div className="inventory-modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setSelected(null)}>
          <section className="inventory-modal customer-modal" role="dialog" aria-modal="true" aria-labelledby="return-title">
            <div className="inventory-modal-header">
              <div><span>Return request</span><h2 id="return-title">#{selected._id.slice(-8).toUpperCase()}</h2></div>
              <button type="button" onClick={() => setSelected(null)} aria-label="Close">×</button>
            </div>
            <div className="inventory-form">
              <div className="return-detail">
                <h3>{selected.returnRequest.reason}</h3>
                <p>{selected.items.map((item) => `${item.quantity}× ${item.name}`).join(", ")}</p>
              </div>
              <label>
                Refund amount (₹)
                <input type="number" min="0" step="0.01" value={refundAmount} onChange={(event) => setRefundAmount(event.target.value)} />
              </label>
              <label>
                Admin notes
                <textarea rows={3} value={notes} onChange={(event) => setNotes(event.target.value)} maxLength={1000} />
              </label>
              {message && <p className="inventory-form-error">{message}</p>}
              <div className="customer-action-row">
                <button type="button" onClick={() => void processReturn("rejected")} disabled={saving}>Reject</button>
                <button type="button" onClick={() => void processReturn("approved")} disabled={saving}>Approve</button>
                <button className="primary" type="button" onClick={() => void processReturn("refunded")} disabled={saving}>Mark refunded</button>
              </div>
            </div>
          </section>
        </div>
      )}
    </AdminLayout>
  );
}

export default CustomersPage;
