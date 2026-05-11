import { useEffect, useState } from "react";

import { DataTable } from "../components/common/DataTable";
import { PageHeader } from "../components/common/PageHeader";
import { createReturn, fetchReturns } from "../services/api/returns";
import { formatCurrency } from "../services/formatters/currency";

export function ReturnsPage() {
  const [returns, setReturns] = useState([]);
  const [form, setForm] = useState({ sale_id: "", sale_item_id: "", quantity: 1, reason: "" });

  const loadReturns = async () => {
    setReturns(await fetchReturns());
  };

  useEffect(() => {
    loadReturns().catch(() => {});
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    await createReturn({
      sale_id: Number(form.sale_id),
      reason: form.reason,
      items: [{ sale_item_id: Number(form.sale_item_id), quantity: Number(form.quantity) }],
    });
    setForm({ sale_id: "", sale_item_id: "", quantity: 1, reason: "" });
    loadReturns();
  };

  return (
    <section>
      <PageHeader
        title="Returns"
        description="Process basic returns against an original sale item to preserve traceability."
      />
      <div className="two-column">
        <form className="card form-stack" onSubmit={handleSubmit}>
          <h4>Process Return</h4>
          <input className="search-input" placeholder="Sale ID" value={form.sale_id} onChange={(event) => setForm({ ...form, sale_id: event.target.value })} />
          <input className="search-input" placeholder="Sale Item ID" value={form.sale_item_id} onChange={(event) => setForm({ ...form, sale_item_id: event.target.value })} />
          <input className="search-input" type="number" min="1" placeholder="Quantity" value={form.quantity} onChange={(event) => setForm({ ...form, quantity: event.target.value })} />
          <textarea className="search-input" placeholder="Reason" value={form.reason} onChange={(event) => setForm({ ...form, reason: event.target.value })} />
          <button className="primary-button" type="submit">Submit Return</button>
        </form>
        <div className="card">
          <DataTable
            columns={[
              { key: "return_number", label: "Return No." },
              { key: "sale_number", label: "Sale No." },
              { key: "total_refund", label: "Refund", render: (row) => formatCurrency(row.total_refund) },
              { key: "status", label: "Status" },
            ]}
            rows={returns}
          />
        </div>
      </div>
    </section>
  );
}

