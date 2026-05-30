"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import type { IProduct } from "@/types";

interface CartItem {
  product: IProduct;
  quantity: number;
  size: string;
  colour: string;
}

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (product: IProduct, quantity: number, size: string, colour: string) => void;
  removeFromCart: (productId: string, size: string, colour: string) => void;
  updateQuantity: (productId: string, size: string, colour: string, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const STORAGE_KEY = "shinestar_cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setCartItems(JSON.parse(stored));
    } catch {}
    setHydrated(true);
  }, []);

  // Save to localStorage on every change
  useEffect(() => {
    if (hydrated) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
    }
  }, [cartItems, hydrated]);

  const addToCart = (product: IProduct, quantity: number, size: string, colour: string) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product._id === product._id && item.size === size && item.colour === colour
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }

      return [...prev, { product, quantity, size, colour }];
    });
  };

  const removeFromCart = (productId: string, size: string, colour: string) => {
    setCartItems((prev) =>
      prev.filter(
        (item) => !(item.product._id === productId && item.size === size && item.colour === colour)
      )
    );
  };

  const updateQuantity = (productId: string, size: string, colour: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, size, colour);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.product._id === productId && item.size === size && item.colour === colour
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => setCartItems([]);

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cartItems.reduce((total, item) => total + item.product.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart, cartCount, cartTotal }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
}
