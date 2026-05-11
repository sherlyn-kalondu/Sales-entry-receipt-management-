import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { PageHeader } from "../components/common/PageHeader";
import { SearchBar } from "../components/common/SearchBar";
import { CartSummary } from "../components/sales/CartSummary";
import { CartTable } from "../components/sales/CartTable";
import { useSalesCart } from "../features/sales/SalesCartContext";
import { searchCustomers } from "../services/api/customers";
import { searchProducts } from "../services/api/products";
import { createSale } from "../services/api/sales";

export function SalesEntryPage() {
  const navigate = useNavigate();
  const { state, dispatch } = useSalesCart();
  const [productQuery, setProductQuery] = useState("");
  const [customerQuery, setCustomerQuery] = useState("");
  const [productResults, setProductResults] = useState([]);
  const [customerResults, setCustomerResults] = useState([]);
  const [error, setError] = useState("");

  const handleProductSearch = async (value) => {
    setProductQuery(value);
    setError("");
    if (value.length < 2) {
      setProductResults([]);
      return;
    }
    try {
      setProductResults(await searchProducts(value));
    } catch {
      setError("Product search failed. Confirm the backend is running and demo products exist.");
      setProductResults([]);
    }
  };

  const handleCustomerSearch = async (value) => {
    setCustomerQuery(value);
    setError("");
    if (value.length < 2) {
      setCustomerResults([]);
      return;
    }
    try {
      setCustomerResults(await searchCustomers(value));
    } catch {
      setError("Customer search failed. Confirm the backend is running and demo customers exist.");
      setCustomerResults([]);
    }
  };

  const handleCheckout = async () => {
    setError("");
    const payload = {
      customer_id: state.selectedCustomer?.id || null,
      cash_received: state.cashReceived,
      items: state.items.map((item) => ({
        product_id: item.id,
        quantity: item.quantity,
        discount_amount: item.discount_amount,
      })),
    };
    try {
      const sale = await createSale(payload);
      dispatch({ type: "RESET" });
      navigate(`/receipts/${sale.id}`);
    } catch (requestError) {
      setError(requestError.response?.data?.cash_received?.[0] || "Checkout failed. Review cart values and backend status.");
    }
  };

  return (
    <section className="grid-layout">
      <div className="content-stack">
        <PageHeader
          title="Sales Entry"
          description="Search customers and products, build a cart, then complete cash checkout."
        />
        <div className="card">
          {error ? <div className="alert error">{error}</div> : null}
          <div className="two-column">
            <div>
              <p className="field-label">Customer Search</p>
              <SearchBar
                placeholder="Search customer..."
                value={customerQuery}
                onChange={handleCustomerSearch}
              />
              <div className="result-stack">
                {customerResults.length ? customerResults.map((customer) => (
                  <button
                    key={customer.id}
                    className="result-tile"
                    onClick={() => dispatch({ type: "SET_CUSTOMER", payload: customer })}
                  >
                    <strong>{customer.name}</strong>
                    <span>{customer.account_reference}</span>
                  </button>
                )) : <div className="empty-panel">Search customers after seeding demo data.</div>}
              </div>
            </div>
            <div>
              <p className="field-label">Product Search</p>
              <SearchBar
                placeholder="Search product..."
                value={productQuery}
                onChange={handleProductSearch}
              />
              <div className="result-stack">
                {productResults.length ? productResults.map((product) => (
                  <button
                    key={product.id}
                    className="result-tile"
                    onClick={() => dispatch({ type: "ADD_ITEM", payload: product })}
                  >
                    <strong>{product.name}</strong>
                    <span>{product.sku}</span>
                  </button>
                )) : <div className="empty-panel">Search products after seeding demo data.</div>}
              </div>
            </div>
          </div>
          {state.selectedCustomer ? (
            <p className="pill">Selected customer: {state.selectedCustomer.name}</p>
          ) : null}
        </div>
        <CartTable
          items={state.items}
          onQuantityChange={(id, quantity) => dispatch({ type: "UPDATE_QUANTITY", payload: { id, quantity } })}
          onDiscountChange={(id, discount) => dispatch({ type: "UPDATE_DISCOUNT", payload: { id, discount } })}
          onRemove={(id) => dispatch({ type: "REMOVE_ITEM", payload: id })}
        />
      </div>
      <CartSummary
        state={state}
        onCashChange={(value) => dispatch({ type: "SET_CASH", payload: value })}
        onCheckout={handleCheckout}
      />
    </section>
  );
}
