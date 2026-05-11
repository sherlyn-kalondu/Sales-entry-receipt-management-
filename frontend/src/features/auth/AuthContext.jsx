import { createContext, useContext, useEffect, useState } from "react";

import { fetchCurrentUser, loginUser, logoutUser } from "../../services/api/auth";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const token = window.localStorage.getItem("authToken");
    if (!token) {
      setIsLoading(false);
      return;
    }

    fetchCurrentUser()
      .then(setUser)
      .catch(() => {
        window.localStorage.removeItem("authToken");
      })
      .finally(() => setIsLoading(false));
  }, []);

  const login = async (credentials) => {
    const currentUser = await loginUser(credentials);
    setUser(currentUser);
    return currentUser;
  };

  const logout = async () => {
    try {
      await logoutUser();
    } finally {
      setUser(null);
    }
  };

  const roleNames = user?.role_names || [];
  const hasRole = (roleName) => Boolean(user?.is_superuser) || roleNames.includes(roleName);

  return (
    <AuthContext.Provider
      value={{
        user,
        roleNames,
        hasRole,
        isSuperuser: Boolean(user?.is_superuser),
        isLoading,
        isAuthenticated: Boolean(user),
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
}
