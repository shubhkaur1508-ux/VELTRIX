import React, { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem("veltrixCart")) || []; }
    catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem("veltrixCart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (car) => setCart((items) => {
    const found = items.find((item) => item.id === car.id);
    return found
      ? items.map((item) => item.id === car.id ? { ...item, quantity: item.quantity + 1 } : item)
      : [...items, { ...car, quantity: 1 }];
  });

  const removeFromCart = (id) => setCart((items) => items.filter((item) => item.id !== id));
  const updateQuantity = (id, amount) => setCart((items) =>
    items.map((item) => item.id === id ? { ...item, quantity: item.quantity + amount } : item)
      .filter((item) => item.quantity > 0)
  );

  return <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity }}>{children}</CartContext.Provider>;
}
export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error("useCart must be used inside CartProvider");
  return value;
}
