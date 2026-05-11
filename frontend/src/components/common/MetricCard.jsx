import { formatCurrency } from "../../services/formatters/currency";

export function MetricCard({ label, value, money = false }) {
  return (
    <article className="metric-card">
      <p className="metric-label">{label}</p>
      <h4>{money ? formatCurrency(value) : value}</h4>
    </article>
  );
}

