"use client";
import Link from "next/link";
import { useCart } from "@/components/CartProvider";
import { useEffect, useRef, useState } from "react";

export function CartStatus() {
  const { items } = useCart();
  const count = items.reduce((s, i) => s + i.qty, 0);

  const prev = useRef(0);
  const [bump, setBump] = useState(false);
  useEffect(() => {
    if (count > prev.current) {
      setBump(true);
      const t = setTimeout(() => setBump(false), 400);
      return () => clearTimeout(t);
    }
    prev.current = count;
  }, [count]);

  return (
    <Link href="/shop/cart" className="inline-flex items-center gap-2 underline" aria-label="Deschide coșul">
      {/* icon coș */}
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M3 3h2l3.6 7.59a2 2 0 0 0 1.79 1.16H17a2 2 0 0 0 2-1.5L21 6H6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="9" cy="20" r="1" fill="currentColor"/><circle cx="17" cy="20" r="1" fill="currentColor"/>
      </svg>
      {/* chiclet */}
      <span className={`inline-flex items-center justify-center rounded-full bg-indigo-600 text-white text-xs px-2 py-0.5 ${bump ? "bump" : ""}`}>
        {count}
      </span>
      <span>Coș</span>
    </Link>
  );
}
