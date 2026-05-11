import { formatCurrency } from "../../services/formatters/currency";

export function CartTable({ items, onQuantityChange, onDiscountChange, onRemove }) {
  return (
    <div className="card">
      <div className="section-header">
        <h4>Sales Cart</h4>
      </div>
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Qty</th>
              <th>Discount</th>
              <th>Tax</th>
              <th>Total</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {items.length ? (
              items.map((item) => {
                const gross = item.unit_price * item.quantity;
                const taxableBase = gross - Number(item.discount_amount || 0);
                const tax = taxableBase * (Number(item.tax_rate_value || 0) / 100);
                const total = taxableBase + tax;
                return (
                  <tr key={item.id}>
                    <td>{item.name}</td>
                    <td>
                      <input
                        className="table-input"
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(event) =>
                          onQuantityChange(item.id, Number(event.target.value || 1))
                        }
                      />
                    </td>
                    <td>
                      <input
                        className="table-input"
                        type="number"
                        min="0"
                        value={item.discount_amount}
                        onChange={(event) =>
                          onDiscountChange(item.id, Number(event.target.value || 0))
                        }
                      />
                    </td>
                    <td>{formatCurrency(tax)}</td>
                    <td>{formatCurrency(total)}</td>
                    <td>
                      <button className="ghost-button" onClick={() => onRemove(item.id)}>
                        Remove
                      </button>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="6">Add products to begin a sale.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

