import { NavLink } from "react-router-dom";

import { useAuth } from "../../features/auth/AuthContext";

export function Sidebar() {
  const { roleNames, isSuperuser } = useAuth();
  const hasRole = (role) => isSuperuser || roleNames.includes(role);
  const navItems = [
    { label: "Dashboard", path: "/dashboard", visible: true },
    { label: "Sales Entry", path: "/sales", visible: hasRole("cashier") || hasRole("administrator") },
    { label: "Products", path: "/products", visible: true },
    { label: "Customers", path: "/customers", visible: true },
    { label: "Reports", path: "/reports", visible: hasRole("accountant") || hasRole("administrator") },
    { label: "Returns", path: "/returns", visible: hasRole("cashier") || hasRole("administrator") },
    { label: "Users", path: "/users", visible: hasRole("administrator") },
    { label: "Audit Trail", path: "/audit", visible: hasRole("administrator") },
    { label: "Account", path: "/account", visible: true },
  ].filter((item) => item.visible);

  return (
    <aside className="sidebar">
      <div>
        <p className="brand-kicker">ERP Sales</p>
        <h1 className="brand-title">Control Desk</h1>
      </div>
      <nav className="nav-stack">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
