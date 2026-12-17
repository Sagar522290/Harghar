import { Link } from "react-router-dom";
import type { Product } from "../api/client";

interface TopCategoriesProps { products: Product[] }

function TopCategories({ products }: TopCategoriesProps) {
  const categories = new Map<string, Product[]>();
  for (const product of products) {
    const name = product.category?.name || "Uncategorized";
    categories.set(name, [...(categories.get(name) || []), product]);
  }
  const featured = Array.from(categories.entries())
    .sort((a, b) => b[1].length - a[1].length)
    .slice(0, 4)
    .map(([category, items], index) => ({
      name: items[0].name,
      category,
      emoji: ["🧥", "🪑", "💄", "🔊"][index % 4],
      tone: ["rose", "sand", "pink", "blue"][index % 4],
      price: `₹${items[0].price.toLocaleString("en-IN")}`,
      sales: `${items.length} items`,
    }));
  return (
    <article className="panel categories-panel">
      <div className="panel-title">
        <h2>Top Categories</h2>
        <Link to="/admin/products">View all</Link>
      </div>
      <div className="top-products">
        {featured.map((product) => (
          <div className="top-product" key={product.name}>
            <div className={`top-product-image ${product.tone}`}>{product.emoji}</div>
            <b>{product.name}</b>
            <small>{product.category}</small>
            <div className="product-meta">
              <span>Price: <strong>{product.price}</strong></span>
              <span>{product.sales}</span>
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}

export default TopCategories;
