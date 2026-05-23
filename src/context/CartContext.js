import { createContext, useContext, useMemo } from "react";
import CartStore from "../store/CartStore";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const store = useMemo(() => new CartStore(), []);

  return <CartContext.Provider value={store}>{children}</CartContext.Provider>;
}

export function useCart() {
  const store = useContext(CartContext);

  if (!store) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return store;
}
