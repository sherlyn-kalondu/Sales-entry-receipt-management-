import { Navigate, Route, Routes } from "react-router-dom";

import { ProtectedRoute } from "./components/auth/ProtectedRoute";
import { RoleRoute } from "./components/auth/RoleRoute";
import { AppShell } from "./components/layout/AppShell";
import { AccountPage } from "./pages/AccountPage";
import { AuditTrailPage } from "./pages/AuditTrailPage";
import { CustomerSearchPage } from "./pages/CustomerSearchPage";
import { DashboardPage } from "./pages/DashboardPage";
import { LoginPage } from "./pages/LoginPage";
import { ProductSearchPage } from "./pages/ProductSearchPage";
import { ReceiptPreviewPage } from "./pages/ReceiptPreviewPage";
import { ReportsPage } from "./pages/ReportsPage";
import { ReturnsPage } from "./pages/ReturnsPage";
import { SalesEntryPage } from "./pages/SalesEntryPage";
import { UsersManagementPage } from "./pages/UsersManagementPage";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route
        path="*"
        element={
          <ProtectedRoute>
            <AppShell>
              <Routes>
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route
                  path="/sales"
                  element={
                    <RoleRoute allowedRoles={["cashier", "administrator"]}>
                      <SalesEntryPage />
                    </RoleRoute>
                  }
                />
                <Route path="/products" element={<ProductSearchPage />} />
                <Route path="/customers" element={<CustomerSearchPage />} />
                <Route
                  path="/reports"
                  element={
                    <RoleRoute allowedRoles={["accountant", "administrator"]}>
                      <ReportsPage />
                    </RoleRoute>
                  }
                />
                <Route
                  path="/returns"
                  element={
                    <RoleRoute allowedRoles={["cashier", "administrator"]}>
                      <ReturnsPage />
                    </RoleRoute>
                  }
                />
                <Route path="/account" element={<AccountPage />} />
                <Route
                  path="/users"
                  element={
                    <RoleRoute allowedRoles={["administrator"]}>
                      <UsersManagementPage />
                    </RoleRoute>
                  }
                />
                <Route
                  path="/audit"
                  element={
                    <RoleRoute allowedRoles={["administrator"]}>
                      <AuditTrailPage />
                    </RoleRoute>
                  }
                />
                <Route path="/receipts/:saleId" element={<ReceiptPreviewPage />} />
              </Routes>
            </AppShell>
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}
