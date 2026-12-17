import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { CART_KEY, loadCart } from "./lib.js";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState(loadCart);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  const value = useMemo(() => {
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = cart.reduce((sum, item) => sum + item.qty * item.price, 0);
    const shipping = subtotal >= 499 || subtotal === 0 ? 0 : 49;
    const total = subtotal + shipping;

    function addToCart(product, amount = 1) {
      setCart((prev) => {
        const found = prev.find((item) => item.id === product.id);
        if (found) {
          return prev.map((item) =>
            item.id === product.id ? { ...item, qty: item.qty + amount } : item
          );
        }
        return [
          ...prev,
          {
            id: product.id,
            name: product.name,
            hindi: product.hindi,
            price: product.price,
            qty: amount,
          },
        ];
      });
    }

    function updateQty(id, next) {
      setCart((prev) =>
        prev
          .map((item) => (item.id === id ? { ...item, qty: next } : item))
          .filter((item) => item.qty > 0)
      );
    }

    function clearCart() {
      setCart([]);
    }

    return { cart, count, subtotal, shipping, total, addToCart, updateQty, clearCart };
  }, [cart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
