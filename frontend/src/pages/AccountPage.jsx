import { useNavigate } from "react-router-dom";

import { PageHeader } from "../components/common/PageHeader";
import { useAuth } from "../features/auth/AuthContext";

export function AccountPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <section>
      <PageHeader
        title="Account"
        description="Current signed-in user and session controls."
        actions={
          <button className="ghost-button bordered-button" onClick={handleLogout}>
            Sign out
          </button>
        }
      />
      <div className="card detail-grid">
        <div>
          <p className="field-label">Username</p>
          <strong>{user?.username}</strong>
        </div>
        <div>
          <p className="field-label">Email</p>
          <strong>{user?.email || "Not set"}</strong>
        </div>
        <div>
          <p className="field-label">First name</p>
          <strong>{user?.first_name || "Not set"}</strong>
        </div>
        <div>
          <p className="field-label">Last name</p>
          <strong>{user?.last_name || "Not set"}</strong>
        </div>
        <div>
          <p className="field-label">Roles</p>
          <strong>{user?.is_superuser ? "superuser" : user?.role_names?.join(", ") || "None"}</strong>
        </div>
      </div>
    </section>
  );
}
