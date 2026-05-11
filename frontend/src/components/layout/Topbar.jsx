import { useAuth } from "../../features/auth/AuthContext";

export function Topbar() {
  const { user, roleNames, isSuperuser } = useAuth();

  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">Sales Operations</p>
        <h2>Daily Sales and Receipt Management</h2>
      </div>
      <div className="user-badge">
        {user ? `${user.username} · ${isSuperuser ? "superuser" : roleNames.join(", ") || "user"}` : "Guest"}
      </div>
    </header>
  );
}
