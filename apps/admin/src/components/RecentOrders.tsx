import { orders } from "../data/dashboardData";
import Icon from "./Icon";

function RecentOrders() {
  return (
    <section className="panel recent-panel">
      <div className="panel-title">
        <div>
          <h2>Recent Orders</h2>
          <p>Latest activity from your store</p>
        </div>
        <div className="order-actions">
          <button><Icon name="download" size={13} /> Download report</button>
          <button>All status <Icon name="chevron" size={12} /></button>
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
            {orders.map((order) => (
              <tr key={order.id}>
                <td>{order.id}</td>
                <td><span className="table-product"><i>{order.emoji}</i>{order.item}</span></td>
                <td>{order.qty}</td>
                <td>{order.price}</td>
                <td>{order.total}</td>
                <td><span className={`order-status ${order.status.toLowerCase()}`}>{order.status}</span></td>
                <td><button className="row-action" aria-label={`View ${order.id}`}>↗</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default RecentOrders;
