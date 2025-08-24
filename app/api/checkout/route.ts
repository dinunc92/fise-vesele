import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { products } from "../../../lib/products";

type CartItem = { id: string; qty: number };
type Payload = { items: CartItem[] };

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function GET() {
  return NextResponse.json({ ok: true });
}

export async function POST(req: NextRequest) {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
  const body = (await req.json()) as Payload;
  const items = body?.items || [];
  if (!items.length) return NextResponse.json({ error: "Nu ai trimis produse." }, { status: 400 });

  const line_items = items.map(({ id, qty }) => {
    const p = products.find(pr => pr.id === id);
    if (!p) throw new Error(`Produs necunoscut: ${id}`);
    return {
      quantity: qty,
      price_data: {
        currency: "ron",
        unit_amount: p.price * 100,
        product_data: { name: p.title, metadata: { productId: p.id, pdfPath: p.pdfPath } },
      },
    };
  });

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items,
    success_url: `${baseUrl}/shop/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${baseUrl}/shop/cart`,
  });

  return NextResponse.json({ url: session.url });
}
