// app/shop/checkout/page.tsx
"use client";

import { useState, useMemo } from "react";
import Button from "@/components/Button";
import { useCart } from "@/components/CartProvider";

export default function CheckoutPage() {
  const { items } = useCart(); // { id: string, qty: number }[]
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const hasItems = items.length > 0;
  const cartForApi = useMemo(
    () => items.map(i => ({ id: i.id, qty: i.qty })),
    [items]
  );

  async function handlePay() {
    if (!hasItems) return;
    try {
      setErr(null);
      setLoading(true);

      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cartForApi,
          successUrl: `${window.location.origin}/shop/success`,
          cancelUrl: `${window.location.origin}/shop/cart`,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "checkout_failed");

      // API-ul trebuie să întoarcă un URL de redirect către Stripe Checkout
      if (data?.url) {
        window.location.href = data.url;
        return;
      }

      throw new Error("Nu am primit linkul de plată.");
    } catch (e: unknown) {
      console.error("[checkout] error:", e);
      setErr("Eroare la inițierea plății.");
      setLoading(false);
    }
  }

  return (
    <main className="container mx-auto px-4 py-10 max-w-xl">
      <h1 className="text-2xl font-bold mb-4">Plată</h1>

      {!hasItems ? (
        <p>Coșul este gol.</p>
      ) : (
        <>
          <ul className="mb-6 list-disc pl-6 text-sm text-gray-700">
            {items.map(i => (
              <li key={i.id}>
                {i.id} — {i.qty} buc
              </li>
            ))}
          </ul>

          {err && (
            <div className="mb-4 rounded-lg border bg-rose-50 p-3 text-sm text-rose-700">
              {err}
            </div>
          )}

          <Button onClick={handlePay} disabled={loading}>
            {loading ? "Se inițializează plata..." : "Plătește cu cardul"}
          </Button>
        </>
      )}
    </main>
  );
}
