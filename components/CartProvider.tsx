"use client";
import { createContext, useContext, useMemo, useState } from "react";
import { products, Product } from "@/lib/products";

type CartItem = { id: string; qty: number };
type CartCtx = {
  items: CartItem[];
  add: (id: string) => void;
  remove: (id: string) => void;
  clear: () => void;
  lines: (Product & { qty: number })[];
  totalRON: number;
};
const Ctx = createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const lines = useMemo(
    () => items.map(i => ({ ...products.find(p => p.id === i.id)!, qty: i.qty })),
    [items]
  );
  const totalRON = lines.reduce((s, l) => s + l.price * l.qty, 0);

  return (
    <Ctx.Provider value={{
      items, lines, totalRON,
      add: (id) => setItems(prev => {
        const found = prev.find(i => i.id === id);
        return found
          ? prev.map(i => i.id === id ? { ...i, qty: i.qty + 1 } : i)
          : [...prev, { id, qty: 1 }];
      }),
      remove: (id) => setItems(prev => prev.filter(i => i.id !== id)),
      clear: () => setItems([])
    }}>
      {children}
    </Ctx.Provider>
  );
}
export const useCart = () => useContext(Ctx)!;
