"use client";
import { Product } from "@/lib/products";
import { useCart } from "@/components/CartProvider";
import { useToast } from "@/components/Toast";
import Button from "@/components/Button";

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const { show } = useToast();

  return (
    <div className="card p-4 bg-white">
      <div className="relative overflow-hidden rounded-xl">
        <img
          src={product.image}
          alt={product.title}
          className="h-40 w-full object-cover transition-transform hover:scale-105"
        />
        <span className="absolute left-2 top-2 rounded-full bg-indigo-600 text-white text-xs px-2 py-0.5">Nou</span>
      </div>

      <h3 className="text-lg font-semibold mt-3">{product.title}</h3>
      <p className="mt-1 text-gray-700"><b>{product.price} RON</b></p>

      <Button onClick={() => { add(product.id); show("✔ Produs adăugat în coș"); }}>
        Adaugă în coș
      </Button>
    </div>
  );
}
