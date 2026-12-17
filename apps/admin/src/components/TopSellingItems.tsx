import { Link } from "react-router-dom";
import type { Order } from "../api/client";

interface TopSellingProps { orders: Order[] }

function TopSellingItems({ orders }: TopSellingProps) {
  const totals = new Map<string, number>();
  for (const order of orders) {
    for (const item of order.items) totals.set(item.name, (totals.get(item.name) || 0) + item.quantity);
  }
  const sellers = Array.from(totals.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, quantity], index) => ({
      name,
      sku: `SOLD${String(index + 1).padStart(3, "0")}`,
      emoji: ["👟", "🪑", "⌚", "👜", "🔊"][index % 5],
      tone: ["blue", "sand", "lavender", "rose", "mint"][index % 5],
      sale: `${quantity} units`,
    }));
  return (
    <article className="panel sellers-panel">
      <div className="panel-title">
        <h2>Top Selling Items</h2>
        <Link to="/admin/products">View all</Link>
      </div>
      <div className="seller-list">
        {sellers.map((seller) => (
          <div className="seller-row" key={seller.sku + seller.name}>
            <span className={`product-thumb ${seller.tone}`}>{seller.emoji}</span>
            <div className="seller-name">
              <b>{seller.name}</b>
              <small>ID: {seller.sku}</small>
            </div>
            <span className="sale-tag">Sale {seller.sale}</span>
          </div>
        ))}
      </div>
    </article>
  );
}

export default TopSellingItems;
