import { useEffect, useState } from "react";

import { DataTable } from "../components/common/DataTable";
import { PageHeader } from "../components/common/PageHeader";
import { createUser, fetchUsers, updateUser } from "../services/api/users";

const defaultForm = {
  username: "",
  email: "",
  first_name: "",
  last_name: "",
  password: "",
  roles: ["cashier"],
  is_active: true,
  is_staff: false,
};

export function UsersManagementPage() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState(defaultForm);
  const [error, setError] = useState("");

  const loadUsers = async () => {
    setUsers(await fetchUsers());
  };

  useEffect(() => {
    loadUsers().catch(() => setError("Failed to load users."));
  }, []);

  const handleCreate = async (event) => {
    event.preventDefault();
    setError("");
    try {
      await createUser(form);
      setForm(defaultForm);
      await loadUsers();
    } catch (requestError) {
      setError(requestError.response?.data?.username?.[0] || "Failed to create user.");
    }
  };

  const handleRoleToggle = (roleName) => {
    setForm((current) => ({
      ...current,
      roles: current.roles.includes(roleName)
        ? current.roles.filter((role) => role !== roleName)
        : [...current.roles, roleName],
    }));
  };

  const toggleUserStatus = async (user) => {
    await updateUser(user.id, { is_active: !user.is_active, roles: user.role_names });
    await loadUsers();
  };

  return (
    <section>
      <PageHeader
        title="User Management"
        description="Administrator area for creating users and assigning cashier, accountant, or administrator roles."
      />
      <div className="two-column">
        <form className="card form-stack" onSubmit={handleCreate}>
          <h4>Create User</h4>
          <input className="search-input" placeholder="Username" value={form.username} onChange={(event) => setForm({ ...form, username: event.target.value })} />
          <input className="search-input" placeholder="Email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
          <input className="search-input" placeholder="First name" value={form.first_name} onChange={(event) => setForm({ ...form, first_name: event.target.value })} />
          <input className="search-input" placeholder="Last name" value={form.last_name} onChange={(event) => setForm({ ...form, last_name: event.target.value })} />
          <input className="search-input" type="password" placeholder="Password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} />
          <div className="role-picker">
            {["cashier", "accountant", "administrator"].map((role) => (
              <label key={role} className="role-chip">
                <input type="checkbox" checked={form.roles.includes(role)} onChange={() => handleRoleToggle(role)} />
                <span>{role}</span>
              </label>
            ))}
          </div>
          {error ? <div className="alert error">{error}</div> : null}
          <button className="primary-button" type="submit">Create User</button>
        </form>
        <div className="card">
          <DataTable
            columns={[
              { key: "username", label: "Username" },
              { key: "email", label: "Email" },
              { key: "role_names", label: "Roles", render: (row) => row.role_names.join(", ") || "None" },
              { key: "is_active", label: "Active", render: (row) => (row.is_active ? "Yes" : "No") },
              { key: "actions", label: "Actions", render: (row) => <button className="ghost-button bordered-button" onClick={() => toggleUserStatus(row)}>{row.is_active ? "Deactivate" : "Activate"}</button> },
            ]}
            rows={users}
          />
        </div>
      </div>
    </section>
  );
}
