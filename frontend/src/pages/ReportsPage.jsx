import { useEffect, useState } from "react";

import { DataTable } from "../components/common/DataTable";
import { MetricCard } from "../components/common/MetricCard";
import { PageHeader } from "../components/common/PageHeader";
import { fetchDailySalesSummary } from "../services/api/dashboard";
import { fetchSalesHistory } from "../services/api/sales";
import { formatCurrency } from "../services/formatters/currency";

export function ReportsPage() {
  const today = new Date().toISOString().slice(0, 10);
  const [date, setDate] = useState(today);
  const [summary, setSummary] = useState({});
  const [sales, setSales] = useState([]);

  useEffect(() => {
    fetchDailySalesSummary(date).then(setSummary).catch(() => {});
    fetchSalesHistory().then(setSales).catch(() => {});
  }, [date]);

  return (
    <section>
      <PageHeader
        title="Reports"
        description="Daily sales summary and transaction history for supervisors and finance review."
        actions={
          <input className="search-input" type="date" value={date} onChange={(event) => setDate(event.target.value)} />
        }
      />
      <div className="metrics-grid">
        <MetricCard label="Transactions" value={summary.transaction_count || 0} />
        <MetricCard label="Subtotal" value={summary.subtotal || 0} money />
        <MetricCard label="Tax" value={summary.tax_total || 0} money />
        <MetricCard label="Grand Total" value={summary.grand_total || 0} money />
      </div>
      <div className="card">
        <DataTable
          columns={[
            { key: "sale_number", label: "Sale No." },
            { key: "customer_name", label: "Customer" },
            { key: "grand_total", label: "Grand Total", render: (row) => formatCurrency(row.grand_total) },
            { key: "status", label: "Status" },
          ]}
          rows={sales}
        />
      </div>
    </section>
  );
}

