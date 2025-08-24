"use client";

import { useMemo } from "react";
import Link from "next/link";
import Button from "@/components/Button";
import { useCart } from "@/components/CartProvider";
import { products, type Product } from "@/lib/products";

type Line = Product & { qty: number; lineTotal: number };

export default function CartPage() {
  const { items, add, remove, clear } = useCart();

  const catalog = useMemo(
    () => Object.fromEntries(products.map(p => [p.id, p] as const)),
    []
  );

  const lines: Line[] = items
    .map(i => {
      const p = catalog[i.id];
      if (!p) return null;
      return { ...p, qty: i.qty, lineTotal: p.price * i.qty };
    })
    .filter((x): x is Line => Boolean(x));

  const hasItems = lines.length > 0;
  const subtotal = lines.reduce((s, l) => s + l.lineTotal, 0);

  return (
    // pb-32 ca să nu fie acoperit de bara sticky pe mobil
    <main className="container mx-auto px-4 py-8 max-w-2xl pb-32 md:pb-12">
      <h1 className="text-2xl font-bold mb-4">Coș</h1>

      {!hasItems ? (
        <div className="card p-4 bg-white text-sm text-gray-700">
          Coșul este gol. <Link href="/" className="underline">Vezi pachetele</Link>.
        </div>
      ) : (
        <>
          <ul className="space-y-3">
            {lines.map(l => (
              <li key={l.id} className="card p-4 bg-white flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <div className="font-medium">{l.title}</div>
                  <div className="text-sm text-gray-600">cant.: {l.qty}</div>
                </div>
                <div className="text-right">
                  <div className="font-semibold">{l.lineTotal} RON</div>
                  <div className="mt-2 flex items-center gap-2">
                    <button
                      className="rounded-lg border px-2 py-1 text-xs hover:bg-gray-50"
                      onClick={() => remove(l.id)}
                      type="button"
                    >
                      -1
                    </button>
                    <button
                      className="rounded-lg border px-2 py-1 text-xs hover:bg-gray-50"
                      onClick={() => add(l.id)}
                      type="button"
                    >
                      +1
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          {/* Rezumat + CTA pe DESKTOP */}
          <div className="card mt-6 p-4 bg-white hidden md:flex items-center justify-between gap-4">
            <div className="text-sm text-gray-700">
              Subtotal: <span className="font-semibold">{subtotal} RON</span>
            </div>
            <Button href="/shop/checkout" className="group">
              Continuă la plată
              <span className="ml-2 transition-transform group-hover:translate-x-0.5">➜</span>
            </Button>
          </div>

          <div className="mt-3 hidden md:block text-right">
            <button
              className="text-xs underline text-gray-500 hover:text-gray-700"
              onClick={() => clear()}
              type="button"
            >
              Golește coșul
            </button>
          </div>
        </>
      )}

      {/* ✅ Bara STICKY pe MOBIL (md:hidden) */}
      {hasItems && (
        <div className="fixed inset-x-0 bottom-0 z-40 md:hidden">
          <div className="mx-auto w-full max-w-[860px] px-3">
            <div
              className="
                mb-3 rounded-2xl border
                bg-white/90 backdrop-blur
                shadow-lg
                p-3
                flex items-center justify-between gap-3
                pb-[calc(env(safe-area-inset-bottom)+0.25rem)]
              "
            >
              <div className="text-sm text-gray-700">
                Subtotal: <span className="font-semibold">{subtotal} RON</span>
              </div>
              <Button href="/shop/checkout" className="shrink-0 group px-4 py-2">
                Continuă la plată
                <span className="ml-2 transition-transform group-hover:translate-x-0.5">➜</span>
              </Button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
