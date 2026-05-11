import { useState } from "react";
import { Navigate } from "react-router-dom";

import { useAuth } from "../features/auth/AuthContext";

export function LoginPage() {
  const { isAuthenticated, login } = useAuth();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);
    try {
      await login(form);
    } catch (requestError) {
      setError(requestError.response?.data?.non_field_errors?.[0] || requestError.response?.data?.detail || "Login failed.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="login-screen">
      <section className="login-panel">
        <p className="eyebrow">ERP Sales Module</p>
        <h1>Sign in</h1>
        <p className="muted">Use a Django user account to access the role-based ERP workspace.</p>
        <form className="form-stack" onSubmit={handleSubmit}>
          <input
            className="search-input"
            placeholder="Username"
            value={form.username}
            onChange={(event) => setForm({ ...form, username: event.target.value })}
          />
          <input
            className="search-input"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(event) => setForm({ ...form, password: event.target.value })}
          />
          {error ? <div className="alert error">{error}</div> : null}
          <button className="primary-button" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Signing in..." : "Sign in"}
          </button>
        </form>
      </section>
    </main>
  );
}
