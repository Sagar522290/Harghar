import { sellers } from "../data/dashboardData";

function TopSellingItems() {
  return (
    <article className="panel sellers-panel">
      <div className="panel-title">
        <h2>Top Selling Items</h2>
        <a href="#products">View all</a>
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
