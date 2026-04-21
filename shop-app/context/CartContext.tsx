import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react";
import toast from "react-hot-toast";

export interface CartItem {
  productId: string;
  title: string;
  price: number;
  thumbnail: string;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  total: number;
  count: number;
  loading: boolean;
  addToCart: (item: Omit<CartItem, "quantity">) => Promise<void>;
  removeFromCart: (productId: string) => Promise<void>;
  updateQuantity: (productId: string, quantity: number) => Promise<void>;
  clearCart: () => Promise<void>;
  refresh: () => Promise<void>;
}

const CartContext = createContext<CartContextType | null>(null);

const SESSION_ID = "myshop-session-001"; // In prod: generate per user

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [total, setTotal] = useState(0);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(false);

  const setCart = (data: { items: CartItem[]; total: number; count: number }) => {
    setItems(data.items);
    setTotal(data.total);
    setCount(data.count);
  };

  const refresh = useCallback(async () => {
    try {
      const res = await fetch(`/api/cart?sessionId=${SESSION_ID}`);
      const data = await res.json();
      setCart(data);
    } catch {}
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  const addToCart = async (item: Omit<CartItem, "quantity">) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/cart?sessionId=${SESSION_ID}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...item, quantity: 1 }),
      });
      const data = await res.json();
      setCart(data);
      toast.success(`Added "${item.title}" to cart 🛍️`, { duration: 2500 });
    } catch {
      toast.error("Failed to add to cart");
    } finally {
      setLoading(false);
    }
  };

  const removeFromCart = async (productId: string) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/cart/${productId}?sessionId=${SESSION_ID}`, { method: "DELETE" });
      const data = await res.json();
      setCart(data);
      toast.success("Item removed from cart");
    } catch {
      toast.error("Failed to remove item");
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (productId: string, quantity: number) => {
    if (quantity < 1) return removeFromCart(productId);
    try {
      const res = await fetch(`/api/cart/${productId}?sessionId=${SESSION_ID}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quantity }),
      });
      const data = await res.json();
      setCart({ ...data, count: data.items?.length || 0 });
    } catch {
      toast.error("Failed to update quantity");
    }
  };

  const clearCart = async () => {
    try {
      await fetch(`/api/cart?sessionId=${SESSION_ID}`, { method: "DELETE" });
      setCart({ items: [], total: 0, count: 0 });
      toast.success("Cart cleared");
    } catch {
      toast.error("Failed to clear cart");
    }
  };

  return (
    <CartContext.Provider value={{ items, total, count, loading, addToCart, removeFromCart, updateQuantity, clearCart, refresh }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
