import { createContext, useContext, useReducer } from "react";

import { initialCartState, salesCartReducer } from "./salesCartReducer";

const SalesCartContext = createContext(null);

export function SalesCartProvider({ children }) {
  const [state, dispatch] = useReducer(salesCartReducer, initialCartState);
  return <SalesCartContext.Provider value={{ state, dispatch }}>{children}</SalesCartContext.Provider>;
}

export function useSalesCart() {
  const context = useContext(SalesCartContext);
  if (!context) {
    throw new Error("useSalesCart must be used within SalesCartProvider");
  }
  return context;
}
