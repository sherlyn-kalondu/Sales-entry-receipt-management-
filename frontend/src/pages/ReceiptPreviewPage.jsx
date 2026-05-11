import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { PageHeader } from "../components/common/PageHeader";
import { fetchReceipt } from "../services/api/sales";
import { formatCurrency } from "../services/formatters/currency";

export function ReceiptPreviewPage() {
  const { saleId } = useParams();
  const [receipt, setReceipt] = useState(null);

  useEffect(() => {
    fetchReceipt(saleId).then((data) => setReceipt(data.receipt)).catch(() => {});
  }, [saleId]);

  return (
    <section>
      <PageHeader
        title="Receipt Preview"
        description="Preview the completed sale before printing or exporting."
      />
      <div className="card receipt-card">
        {receipt ? (
          <>
            <h4>{receipt.receipt?.receipt_number || receipt.sale_number}</h4>
            <p>Sale Number: {receipt.sale_number}</p>
            <p>Customer: {receipt.customer_name || "Walk-in Customer"}</p>
            <div className="receipt-lines">
              {receipt.items.map((item) => (
                <div key={item.id} className="summary-row">
                  <span>{item.product_name} x {item.quantity}</span>
                  <strong>{formatCurrency(item.line_total)}</strong>
                </div>
              ))}
            </div>
            <div className="summary-row total-row">
              <span>Grand Total</span>
              <strong>{formatCurrency(receipt.grand_total)}</strong>
            </div>
            <div className="summary-row">
              <span>Cash Received</span>
              <strong>{formatCurrency(receipt.cash_received)}</strong>
            </div>
            <div className="summary-row">
              <span>Change</span>
              <strong>{formatCurrency(receipt.change_given)}</strong>
            </div>
          </>
        ) : (
          <p>Loading receipt...</p>
        )}
      </div>
    </section>
  );
}

