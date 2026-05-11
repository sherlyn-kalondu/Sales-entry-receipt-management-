import { useState } from "react";

import { DataTable } from "../components/common/DataTable";
import { PageHeader } from "../components/common/PageHeader";
import { SearchBar } from "../components/common/SearchBar";
import { searchCustomers } from "../services/api/customers";

export function CustomerSearchPage() {
  const [query, setQuery] = useState("");
  const [rows, setRows] = useState([]);
  const [error, setError] = useState("");

  const handleSearch = async (value) => {
    setQuery(value);
    setError("");
    if (value.length < 2) {
      setRows([]);
      return;
    }
    try {
      const data = await searchCustomers(value);
      setRows(data);
    } catch {
      setError("Customer search failed. Confirm the backend is running and you have demo data.");
      setRows([]);
    }
  };

  return (
    <section>
      <PageHeader
        title="Customer Search"
        description="Find customers by name, phone number, or account reference."
      />
      <div className="card">
        <SearchBar placeholder="Search customers..." value={query} onChange={handleSearch} />
        <p className="muted">Try demo values such as `Mary`, `John`, `Amina`, or `CUST-001` after seeding data.</p>
        {error ? <div className="alert error">{error}</div> : null}
        <DataTable
          columns={[
            { key: "account_reference", label: "Account Ref" },
            { key: "name", label: "Customer" },
            { key: "phone", label: "Phone" },
            { key: "email", label: "Email" },
          ]}
          rows={rows}
        />
      </div>
    </section>
  );
}
