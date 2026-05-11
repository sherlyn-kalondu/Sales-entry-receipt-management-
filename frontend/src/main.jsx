import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import { AuthProvider } from "./features/auth/AuthContext";
import { SalesCartProvider } from "./features/sales/SalesCartContext";
import "./styles/index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <SalesCartProvider>
          <App />
        </SalesCartProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
