import { useNavigate } from "react-router-dom";

function PointsCard({ productCount }: { productCount: number }) {
  const navigate = useNavigate();
  return (
    <article className="points-card">
      <div className="trophy" aria-hidden="true">🏆</div>
      <strong>{productCount}</strong>
      <h2>Active Products</h2>
      <p>Products currently available in the catalog.</p>
      <div>
        <button type="button" onClick={() => navigate("/admin/products")}>Manage</button>
        <button type="button" onClick={() => navigate("/admin/pricing")}>Pricing</button>
      </div>
    </article>
  );
}

export default PointsCard;
