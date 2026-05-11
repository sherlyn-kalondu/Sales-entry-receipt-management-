import { formatCurrency } from "../../services/formatters/currency";

export function CartSummary({ state, onCashChange, onCheckout }) {
  return (
    <aside className="card summary-card">
      <h4>Settlement</h4>
      <div className="summary-row">
        <span>Subtotal</span>
        <strong>{formatCurrency(state.subtotal)}</strong>
      </div>
      <div className="summary-row">
        <span>Discount</span>
        <strong>{formatCurrency(state.discountTotal)}</strong>
      </div>
      <div className="summary-row">
        <span>Tax</span>
        <strong>{formatCurrency(state.taxTotal)}</strong>
      </div>
      <div className="summary-row total-row">
        <span>Grand Total</span>
        <strong>{formatCurrency(state.grandTotal)}</strong>
      </div>
      <label className="stack-field">
        <span>Cash Received</span>
        <input
          className="search-input"
          type="number"
          min="0"
          value={state.cashReceived}
          onChange={(event) => onCashChange(event.target.value)}
        />
      </label>
      <div className="summary-row">
        <span>Change</span>
        <strong>{formatCurrency(state.change)}</strong>
      </div>
      <button className="primary-button" onClick={onCheckout} disabled={!state.items.length}>
        Finalize Sale
      </button>
    </aside>
  );
}

