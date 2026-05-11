import { useEffect, useState } from "react";

import { DataTable } from "../components/common/DataTable";
import { PageHeader } from "../components/common/PageHeader";
import { fetchAuditLogs } from "../services/api/audit";

export function AuditTrailPage() {
  const [logs, setLogs] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchAuditLogs().then(setLogs).catch(() => setError("Failed to load audit logs."));
  }, []);

  return (
    <section>
      <PageHeader
        title="Audit Trail"
        description="Administrator audit records for sensitive transactional actions."
      />
      <div className="card">
        {error ? <div className="alert error">{error}</div> : null}
        <DataTable
          columns={[
            { key: "created_at", label: "Created" },
            { key: "action", label: "Action" },
            { key: "entity_type", label: "Entity" },
            { key: "description", label: "Description" },
          ]}
          rows={logs}
        />
      </div>
    </section>
  );
}
