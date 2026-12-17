import { useEffect, useState, type FormEvent } from "react";
import AdminLayout from "../components/AdminLayout";
import Icon from "../components/Icon";
import {
  ApiError,
  listCategories,
  listProducts,
  updateProduct,
  type Category,
  type Product,
} from "../api/client";

interface OfferForm {
  mode: "clear" | "percentage";
  name: string;
  discount: string;
  endsAt: string;
}

function PricingPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [selected, setSelected] = useState<Product | null>(null);
  const [form, setForm] = useState<OfferForm>({ mode: "percentage", name: "", discount: "10", endsAt: "" });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  async function load() {
    setLoading(true);
    try {
      const [productResult, categoryResult] = await Promise.all([listProducts(search), listCategories()]);
      setProducts(productResult.data);
      setCategories(categoryResult.data);
    } catch (error) {
      setMessage(error instanceof ApiError ? error.message : "Unable to load pricing.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { void load(); }, []);

  const visibleProducts = products.filter((product) =>
    category === "all" || product.category?.slug === category,
  );
  const activeOffers = products.filter((product) =>
    Number(product.discountPercent || 0) > 0 &&
    (!product.offerEndsAt || new Date(product.offerEndsAt).getTime() > Date.now()),
  );

  function openOffer(product: Product) {
    setSelected(product);
    setForm({
      mode: "percentage",
      name: product.offerName || "",
      discount: String(product.discountPercent || 10),
      endsAt: product.offerEndsAt ? new Date(product.offerEndsAt).toISOString().slice(0, 10) : "",
    });
    setMessage("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selected) return;
    const discount = form.mode === "clear" ? 0 : Number(form.discount);
    if (form.mode === "percentage" && (!Number.isFinite(discount) || discount < 1 || discount > 100)) {
      setMessage("Enter a discount from 1% to 100%.");
      return;
    }
    setSaving(true);
    setMessage("");
    try {
      const originalPrice = Number(selected.compareAtPrice || selected.price);
      const compareAtPrice = form.mode === "clear" ? null : originalPrice;
      const salePrice = form.mode === "clear"
        ? originalPrice
        : Math.round((originalPrice * (1 - discount / 100) + Number.EPSILON) * 100) / 100;
      await updateProduct(selected._id, {
        name: selected.name,
        description: selected.description || "",
        category: selected.category._id,
        price: salePrice,
        stock: selected.stock,
        images: selected.images || [],
        compareAtPrice,
        discountPercent: discount,
        offerName: form.mode === "clear" ? "" : form.name.trim(),
        offerEndsAt: form.mode === "clear" || !form.endsAt ? null : new Date(`${form.endsAt}T23:59:59`).toISOString(),
      });
      setSelected(null);
      await load();
    } catch (error) {
      setMessage(error instanceof ApiError ? error.message : "Unable to update offer.");
    } finally {
      setSaving(false);
    }
  }

  async function handleSearch() {
    setLoading(true);
    try {
      const result = await listProducts(search);
      setProducts(result.data);
    } catch (error) {
      setMessage(error instanceof ApiError ? error.message : "Unable to search products.");
    } finally {
      setLoading(false);
    }
  }

  function offerFor(product: Product) {
    const discount = Number(product.discountPercent || 0);
    if (discount <= 0) return null;
    const expired = product.offerEndsAt ? new Date(product.offerEndsAt).getTime() < Date.now() : false;
    return { discount, expired };
  }

  return (
    <AdminLayout>
      <div className="dashboard-title pricing-heading">
        <div className="dashboard-heading">
          <div className="dashboard-eyebrow">Promotions</div>
          <h1>Pricing & Offers</h1>
          <p>Manage product prices, discounts, and promotional campaigns.</p>
        </div>
      </div>

      <section className="pricing-summary" aria-label="Pricing overview">
        <article className="panel">
          <span className="pricing-summary-icon orange"><Icon name="badge" size={18} /></span>
          <div><strong>{activeOffers.length}</strong><p>Active offers</p></div>
        </article>
        <article className="panel">
          <span className="pricing-summary-icon purple"><Icon name="product" size={18} /></span>
          <div><strong>{products.length}</strong><p>Priced products</p></div>
        </article>
        <article className="panel">
          <span className="pricing-summary-icon green"><Icon name="trend" size={18} /></span>
          <div><strong>₹{products.reduce((sum, product) => sum + Number(product.price || 0), 0).toLocaleString("en-IN")}</strong><p>Catalog value</p></div>
        </article>
      </section>

      {message && <div className="inventory-message" role="status">{message}</div>}

      <section className="panel pricing-panel">
        <div className="pricing-toolbar">
          <label className="inventory-search">
            <Icon name="search" size={16} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              onKeyDown={(event) => event.key === "Enter" && void handleSearch()}
              placeholder="Search product price"
              aria-label="Search product price"
            />
          </label>
          <select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Filter by category">
            <option value="all">All categories</option>
            {categories.map((item) => <option key={item._id} value={item.slug}>{item.name}</option>)}
          </select>
        </div>

        {loading ? (
          <div className="inventory-empty">Loading pricing...</div>
        ) : visibleProducts.length === 0 ? (
          <div className="inventory-empty">
            <span>🏷️</span>
            <h2>No products available</h2>
            <p>Add products in the inventory module before creating offers.</p>
          </div>
        ) : (
          <div className="inventory-table-scroll">
            <table className="inventory-table pricing-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Base price</th>
                  <th>Offer price</th>
                  <th>Status</th>
                  <th aria-label="Actions" />
                </tr>
              </thead>
              <tbody>
                {visibleProducts.map((product) => {
                  const offer = offerFor(product);
                  return (
                    <tr key={product._id}>
                      <td>
                        <div className="inventory-product">
                          <div className="inventory-product-image">
                            {product.images?.[0] ? <img src={product.images[0]} alt="" /> : "🏷️"}
                          </div>
                          <div>
                            <strong>{product.name}</strong>
                            <span>{product.offerName || "Standard pricing"}</span>
                          </div>
                        </div>
                      </td>
                      <td>{product.category?.name || "Uncategorized"}</td>
                      <td>
                        {Number(product.compareAtPrice || 0) > 0
                          ? <span className="pricing-original">₹{Number(product.compareAtPrice).toLocaleString("en-IN")}</span>
                          : <strong>₹{Number(product.price).toLocaleString("en-IN")}</strong>}
                      </td>
                      <td><strong className="pricing-sale">₹{Number(product.price).toLocaleString("en-IN")}</strong></td>
                      <td>
                        {offer ? (
                          <span className={offer.expired ? "pricing-status expired" : "pricing-status"}>
                            {offer.expired ? "Expired" : `${offer.discount}% OFF`}
                          </span>
                        ) : <span className="pricing-status standard">Standard</span>}
                      </td>
                      <td>
                        <button className="pricing-edit" type="button" onClick={() => openOffer(product)}>
                          {offer ? "Edit offer" : "Add offer"}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {selected && (
        <div className="inventory-modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setSelected(null)}>
          <section className="inventory-modal pricing-modal" role="dialog" aria-modal="true" aria-labelledby="offer-title">
            <div className="inventory-modal-header">
              <div><span>Promotion</span><h2 id="offer-title">{selected.name}</h2></div>
              <button type="button" onClick={() => setSelected(null)} aria-label="Close">×</button>
            </div>
            <form className="inventory-form" onSubmit={handleSubmit}>
              <div className="pricing-mode">
                <button type="button" className={form.mode === "percentage" ? "active" : ""} onClick={() => setForm({ ...form, mode: "percentage" })}>Percentage discount</button>
                <button type="button" className={form.mode === "clear" ? "active" : ""} onClick={() => setForm({ ...form, mode: "clear" })}>Remove offer</button>
              </div>
              {form.mode === "percentage" && (
                <>
                  <label>
                    Offer name
                    <input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} maxLength={120} placeholder="Weekend sale" />
                  </label>
                  <label>
                    Discount %
                    <input type="number" min="1" max="100" value={form.discount} onChange={(event) => setForm({ ...form, discount: event.target.value })} required />
                  </label>
                  <label>
                    Offer end date
                    <input type="date" value={form.endsAt} onChange={(event) => setForm({ ...form, endsAt: event.target.value })} />
                  </label>
                  <div className="pricing-preview">
                    <span>Offer preview</span>
                    <strong>
                      ₹{Math.round((Number(selected.compareAtPrice || selected.price) * (1 - (Number(form.discount) || 0) / 100)) * 100) / 100}
                    </strong>
                    <small>
                      from ₹{Number(selected.compareAtPrice || selected.price).toLocaleString("en-IN")} · {form.discount || 0}% off
                    </small>
                  </div>
                </>
              )}
              {message && <p className="inventory-form-error">{message}</p>}
              <div className="inventory-modal-actions">
                <button type="button" onClick={() => setSelected(null)}>Cancel</button>
                <button className="primary" type="submit" disabled={saving}>{saving ? "Saving..." : form.mode === "clear" ? "Remove offer" : "Apply offer"}</button>
              </div>
            </form>
          </section>
        </div>
      )}
    </AdminLayout>
  );
}

export default PricingPage;
