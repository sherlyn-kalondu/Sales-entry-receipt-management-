import { Navigate } from "react-router-dom";

import { useAuth } from "../../features/auth/AuthContext";

export function RoleRoute({ allowedRoles, children }) {
  const { isLoading, isSuperuser, roleNames } = useAuth();

  if (isLoading) {
    return <div className="card">Checking role access...</div>;
  }

  if (isSuperuser || allowedRoles.some((role) => roleNames.includes(role))) {
    return children;
  }

  return <Navigate to="/dashboard" replace />;
}
