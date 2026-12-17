import { useEffect, useState, type FormEvent } from "react";
import AdminLayout from "../components/AdminLayout";
import Icon from "../components/Icon";
import {
  ApiError,
  createProduct,
  listCategories,
  listProducts,
  removeProduct,
  updateProduct,
  type Category,
  type Product,
} from "../api/client";

const emptyForm = {
  name: "",
  description: "",
  category: "",
  price: "",
  stock: "",
  imageUrl: "",
};

function InventoryPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [search, setSearch] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const [productResult, categoryResult] = await Promise.all([
        listProducts(search),
        listCategories(),
      ]);
      setProducts(productResult.data);
      setCategories(categoryResult.data);
    } catch (error) {
      setMessage(error instanceof ApiError ? error.message : "Unable to load inventory.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void load();
  }, []);

  function openCreate() {
    setEditing(null);
    setForm({
      ...emptyForm,
      category: categories[0]?._id || "",
    });
    setMessage("");
    setFormOpen(true);
  }

  function openEdit(product: Product) {
    setEditing(product);
    setForm({
      name: product.name,
      description: product.description || "",
      category: product.category?._id || "",
      price: String(product.price),
      stock: String(product.stock),
      imageUrl: product.images?.[0] || "",
    });
    setMessage("");
    setFormOpen(true);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const price = Number(form.price);
    const stock = Number(form.stock);
    if (form.name.trim().length < 2 || !form.category || !Number.isFinite(price) || price < 0 || !Number.isInteger(stock) || stock < 0) {
      setMessage("Complete all required fields with a valid price and stock quantity.");
      return;
    }
    setSaving(true);
    setMessage("");
    const input = {
      name: form.name,
      description: form.description,
      category: form.category,
      price,
      stock,
      images: form.imageUrl.trim() ? [form.imageUrl.trim()] : [],
      compareAtPrice: editing?.compareAtPrice ?? null,
      discountPercent: editing?.discountPercent ?? 0,
      offerName: editing?.offerName ?? "",
      offerEndsAt: editing?.offerEndsAt ?? null,
    };
    try {
      if (editing) await updateProduct(editing._id, input);
      else await createProduct(input);
      setFormOpen(false);
      await load();
    } catch (error) {
      setMessage(error instanceof ApiError ? error.message : "Unable to save product.");
    } finally {
      setSaving(false);
    }
  }

  async function handleRemove(product: Product) {
    if (!window.confirm(`Remove "${product.name}" from the store?`)) return;
    try {
      await removeProduct(product._id);
      setProducts((current) => current.filter((item) => item._id !== product._id));
    } catch (error) {
      setMessage(error instanceof ApiError ? error.message : "Unable to remove product.");
    }
  }

  async function handleSearch() {
    setLoading(true);
    try {
      const result = await listProducts(search);
      setProducts(result.data);
    } catch (error) {
      setMessage(error instanceof ApiError ? error.message : "Unable to search inventory.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AdminLayout>
      <div className="dashboard-title inventory-heading">
        <div className="dashboard-heading">
          <div className="dashboard-eyebrow">Catalog</div>
          <h1>Product & Inventory</h1>
          <p>Manage products, categories, pricing, and stock.</p>
        </div>
        <button className="inventory-add" type="button" onClick={openCreate}>
          <span>+</span> Add product
        </button>
      </div>

      {message && <div className="inventory-message" role="status">{message}</div>}

      <section className="panel inventory-panel">
        <div className="inventory-toolbar">
          <label className="inventory-search">
            <Icon name="search" size={16} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              onKeyDown={(event) => event.key === "Enter" && void handleSearch()}
              placeholder="Search products"
              aria-label="Search products"
            />
          </label>
          <div className="inventory-count">
            <strong>{products.length}</strong> products
          </div>
        </div>

        {loading ? (
          <div className="inventory-empty">Loading inventory...</div>
        ) : products.length === 0 ? (
          <div className="inventory-empty">
            <span>📦</span>
            <h2>No products found</h2>
            <p>Add a product to start building your catalog.</p>
            <button type="button" onClick={openCreate}>Add first product</button>
          </div>
        ) : (
          <div className="inventory-table-scroll">
            <table className="inventory-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Status</th>
                  <th aria-label="Actions" />
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product._id}>
                    <td>
                      <div className="inventory-product">
                        <div className="inventory-product-image">
                          {product.images?.[0] ? <img src={product.images[0]} alt="" /> : "📦"}
                        </div>
                        <div>
                          <strong>{product.name}</strong>
                          <span>{product.description || "No description"}</span>
                        </div>
                      </div>
                    </td>
                    <td>{product.category?.name || "Uncategorized"}</td>
                    <td><strong>₹{Number(product.price).toLocaleString("en-IN")}</strong></td>
                    <td>
                      <span className={product.stock < 10 ? "stock-low" : "stock-ok"}>
                        {product.stock} units
                      </span>
                    </td>
                    <td><span className="inventory-status">Active</span></td>
                    <td>
                      <div className="inventory-actions">
                        <button type="button" onClick={() => openEdit(product)} aria-label={`Edit ${product.name}`}>Edit</button>
                        <button className="remove" type="button" onClick={() => void handleRemove(product)} aria-label={`Remove ${product.name}`}>Remove</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {formOpen && (
        <div className="inventory-modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setFormOpen(false)}>
          <section className="inventory-modal" role="dialog" aria-modal="true" aria-labelledby="product-form-title">
            <div className="inventory-modal-header">
              <div>
                <span>Catalog</span>
                <h2 id="product-form-title">{editing ? "Edit product" : "Add new product"}</h2>
              </div>
              <button type="button" onClick={() => setFormOpen(false)} aria-label="Close">×</button>
            </div>
            <form className="inventory-form" onSubmit={handleSubmit}>
              <label>
                Product name *
                <input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required maxLength={160} />
              </label>
              <label>
                Category *
                <select value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })} required>
                  <option value="">Select category</option>
                  {categories.map((category) => (
                    <option key={category._id} value={category._id}>{category.name}</option>
                  ))}
                </select>
              </label>
              <div className="inventory-form-grid">
                <label>
                  Price (₹) *
                  <input type="number" min="0" step="0.01" value={form.price} onChange={(event) => setForm({ ...form, price: event.target.value })} required />
                </label>
                <label>
                  Stock *
                  <input type="number" min="0" step="1" value={form.stock} onChange={(event) => setForm({ ...form, stock: event.target.value })} required />
                </label>
              </div>
              <label>
                Image URL
                <input type="url" value={form.imageUrl} onChange={(event) => setForm({ ...form, imageUrl: event.target.value })} placeholder="https://..." />
              </label>
              <label>
                Description
                <textarea value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} maxLength={5000} rows={4} />
              </label>
              {message && <p className="inventory-form-error">{message}</p>}
              <div className="inventory-modal-actions">
                <button type="button" onClick={() => setFormOpen(false)}>Cancel</button>
                <button className="primary" type="submit" disabled={saving}>{saving ? "Saving..." : editing ? "Save changes" : "Add product"}</button>
              </div>
            </form>
          </section>
        </div>
      )}
    </AdminLayout>
  );
}

export default InventoryPage;
