import { useEffect, useState } from "react";

import { MetricCard } from "../components/common/MetricCard";
import { PageHeader } from "../components/common/PageHeader";
import { fetchDashboardSummary } from "../services/api/dashboard";

export function DashboardPage() {
  const [summary, setSummary] = useState({
    sales_count: 0,
    gross_sales: 0,
    returns_count: 0,
    refund_total: 0,
  });

  useEffect(() => {
    fetchDashboardSummary().then(setSummary).catch(() => {});
  }, []);

  return (
    <section>
      <PageHeader
        title="Dashboard"
        description="High-level operational view for sales, refunds, and daily activity."
      />
      <div className="metrics-grid">
        <MetricCard label="Transactions" value={summary.sales_count} />
        <MetricCard label="Gross Sales" value={summary.gross_sales} money />
        <MetricCard label="Returns" value={summary.returns_count} />
        <MetricCard label="Refund Total" value={summary.refund_total} money />
      </div>
    </section>
  );
}

