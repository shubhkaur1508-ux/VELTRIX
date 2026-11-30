import React, { createContext, useContext, useEffect, useState } from "react";

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState(() => {
    try { return JSON.parse(localStorage.getItem("veltrixWishlist")) || []; }
    catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem("veltrixWishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const addToWishlist = (car) => setWishlist((items) =>
    items.some((item) => item.id === car.id) ? items : [...items, car]
  );
  const removeFromWishlist = (id) => setWishlist((items) => items.filter((item) => item.id !== id));
  const isInWishlist = (id) => wishlist.some((item) => item.id === id);

  return <WishlistContext.Provider value={{ wishlist, addToWishlist, removeFromWishlist, isInWishlist }}>{children}</WishlistContext.Provider>;
}
export function useWishlist() {
  const value = useContext(WishlistContext);
  if (!value) throw new Error("useWishlist must be used inside WishlistProvider");
  return value;
}
