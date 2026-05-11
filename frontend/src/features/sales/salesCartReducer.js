const recalculate = (items, cashReceived = 0) => {
  const subtotal = items.reduce((sum, item) => sum + item.unit_price * item.quantity, 0);
  const discountTotal = items.reduce((sum, item) => sum + Number(item.discount_amount || 0), 0);
  const taxTotal = items.reduce((sum, item) => {
    const gross = item.unit_price * item.quantity;
    const taxableBase = gross - Number(item.discount_amount || 0);
    return sum + taxableBase * (Number(item.tax_rate_value || 0) / 100);
  }, 0);
  const grandTotal = subtotal - discountTotal + taxTotal;

  return {
    items,
    subtotal,
    discountTotal,
    taxTotal,
    grandTotal,
    cashReceived,
    change: Math.max(cashReceived - grandTotal, 0),
  };
};

export const initialCartState = {
  items: [],
  subtotal: 0,
  discountTotal: 0,
  taxTotal: 0,
  grandTotal: 0,
  cashReceived: 0,
  change: 0,
  selectedCustomer: null,
};

export const salesCartReducer = (state, action) => {
  switch (action.type) {
    case "SET_CUSTOMER":
      return { ...state, selectedCustomer: action.payload };
    case "ADD_ITEM": {
      const existingItem = state.items.find((item) => item.id === action.payload.id);
      const items = existingItem
        ? state.items.map((item) =>
            item.id === action.payload.id ? { ...item, quantity: item.quantity + 1 } : item
          )
        : [...state.items, { ...action.payload, quantity: 1, discount_amount: 0 }];
      return { ...state, ...recalculate(items, state.cashReceived) };
    }
    case "UPDATE_QUANTITY": {
      const items = state.items.map((item) =>
        item.id === action.payload.id ? { ...item, quantity: action.payload.quantity } : item
      );
      return { ...state, ...recalculate(items, state.cashReceived) };
    }
    case "UPDATE_DISCOUNT": {
      const items = state.items.map((item) =>
        item.id === action.payload.id ? { ...item, discount_amount: action.payload.discount } : item
      );
      return { ...state, ...recalculate(items, state.cashReceived) };
    }
    case "REMOVE_ITEM": {
      const items = state.items.filter((item) => item.id !== action.payload);
      return { ...state, ...recalculate(items, state.cashReceived) };
    }
    case "SET_CASH": {
      return { ...state, ...recalculate(state.items, Number(action.payload || 0)) };
    }
    case "RESET":
      return initialCartState;
    default:
      return state;
  }
};

