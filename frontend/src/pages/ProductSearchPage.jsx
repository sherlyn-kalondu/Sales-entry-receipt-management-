import { useEffect, useState } from "react";

import { DataTable } from "../components/common/DataTable";
import { PageHeader } from "../components/common/PageHeader";
import { SearchBar } from "../components/common/SearchBar";
import { useAuth } from "../features/auth/AuthContext";
import { createProduct, fetchCategories, fetchProducts, fetchTaxRates, searchProducts } from "../services/api/products";
import { formatCurrency } from "../services/formatters/currency";

export function ProductSearchPage() {
  const { hasRole } = useAuth();
  const [query, setQuery] = useState("");
  const [rows, setRows] = useState([]);
  const [error, setError] = useState("");
  const [catalogRows, setCatalogRows] = useState([]);
  const [categories, setCategories] = useState([]);
  const [taxRates, setTaxRates] = useState([]);
  const [form, setForm] = useState({
    category: "",
    tax_rate: "",
    sku: "",
    barcode: "",
    name: "",
    description: "",
    unit_price: "",
    stock_quantity: "",
    is_active: true,
  });

  const isAdmin = hasRole("administrator");

  const loadCatalog = async () => {
    setCatalogRows(await fetchProducts());
  };

  useEffect(() => {
    loadCatalog().catch(() => {});
    if (isAdmin) {
      fetchCategories().then(setCategories).catch(() => {});
      fetchTaxRates().then(setTaxRates).catch(() => {});
    }
  }, [isAdmin]);

  const handleSearch = async (value) => {
    setQuery(value);
    setError("");
    if (value.length < 2) {
      setRows([]);
      return;
    }
    try {
      const data = await searchProducts(value);
      setRows(data);
    } catch {
      setError("Product search failed. Confirm the backend is running and you have demo data.");
      setRows([]);
    }
  };

  const handleCreateProduct = async (event) => {
    event.preventDefault();
    setError("");
    try {
      await createProduct({
        ...form,
        unit_price: Number(form.unit_price),
        stock_quantity: Number(form.stock_quantity),
      });
      setForm({
        category: "",
        tax_rate: "",
        sku: "",
        barcode: "",
        name: "",
        description: "",
        unit_price: "",
        stock_quantity: "",
        is_active: true,
      });
      await loadCatalog();
    } catch (requestError) {
      setError(
        requestError.response?.data?.sku?.[0] ||
          requestError.response?.data?.name?.[0] ||
          "Product creation failed. Check required fields and administrator access."
      );
    }
  };

  return (
    <section>
      <PageHeader
        title="Products"
        description="Search the catalog and, for administrators, create products used by the sales module."
      />
      {isAdmin ? (
        <div className="card">
          <div className="section-header">
            <h4>Product Management</h4>
          </div>
          <form className="form-stack" onSubmit={handleCreateProduct}>
            <div className="two-column">
              <input className="search-input" placeholder="SKU" value={form.sku} onChange={(event) => setForm({ ...form, sku: event.target.value })} />
              <input className="search-input" placeholder="Barcode" value={form.barcode} onChange={(event) => setForm({ ...form, barcode: event.target.value })} />
              <input className="search-input" placeholder="Product name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
              <input className="search-input" placeholder="Unit price" type="number" min="0" step="0.01" value={form.unit_price} onChange={(event) => setForm({ ...form, unit_price: event.target.value })} />
              <input className="search-input" placeholder="Stock quantity" type="number" min="0" value={form.stock_quantity} onChange={(event) => setForm({ ...form, stock_quantity: event.target.value })} />
              <select className="search-input" value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })}>
                <option value="">Select category</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>{category.name}</option>
                ))}
              </select>
              <select className="search-input" value={form.tax_rate} onChange={(event) => setForm({ ...form, tax_rate: event.target.value })}>
                <option value="">Select tax rate</option>
                {taxRates.map((taxRate) => (
                  <option key={taxRate.id} value={taxRate.id}>{taxRate.name}</option>
                ))}
              </select>
              <label className="role-chip">
                <input type="checkbox" checked={form.is_active} onChange={(event) => setForm({ ...form, is_active: event.target.checked })} />
                <span>Active product</span>
              </label>
            </div>
            <textarea className="search-input" placeholder="Description" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} />
            <button className="primary-button" type="submit">Create Product</button>
          </form>
        </div>
      ) : null}
      <div className="card">
        <SearchBar placeholder="Search products..." value={query} onChange={handleSearch} />
        <p className="muted">Try demo values such as `mouse`, `keyboard`, `receipt`, or `SKU-001` after seeding data.</p>
        {error ? <div className="alert error">{error}</div> : null}
        <DataTable
          columns={[
            { key: "sku", label: "SKU" },
            { key: "name", label: "Product" },
            { key: "stock_quantity", label: "Stock" },
            { key: "unit_price", label: "Unit Price", render: (row) => formatCurrency(row.unit_price) },
          ]}
          rows={rows}
        />
      </div>
      <div className="card">
        <div className="section-header">
          <h4>Catalog Snapshot</h4>
        </div>
        <DataTable
          columns={[
            { key: "sku", label: "SKU" },
            { key: "name", label: "Product" },
            { key: "category_name", label: "Category" },
            { key: "stock_quantity", label: "Stock" },
            { key: "unit_price", label: "Unit Price", render: (row) => formatCurrency(row.unit_price) },
            { key: "is_active", label: "Active", render: (row) => (row.is_active ? "Yes" : "No") },
          ]}
          rows={catalogRows}
        />
      </div>
    </section>
  );
}
