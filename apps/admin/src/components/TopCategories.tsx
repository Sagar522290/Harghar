import { products } from "../data/dashboardData";

function TopCategories() {
  return (
    <article className="panel categories-panel">
      <div className="panel-title">
        <h2>Top Categories</h2>
        <a href="#categories">View all</a>
      </div>
      <div className="top-products">
        {products.map((product) => (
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
