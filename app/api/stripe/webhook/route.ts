// app/api/stripe/webhook/route.ts
import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { Resend } from "resend";
import fs from "node:fs";
import path from "node:path";
import { products as localProducts } from "../../../../lib/products";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
const resend = new Resend(process.env.RESEND_API_KEY!);
const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET!;

export async function POST(req: NextRequest) {
  const sig = req.headers.get("stripe-signature") ?? "";
  const raw = await req.text();

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(raw, sig, endpointSecret);
  } catch (err) {
    const msg = err instanceof Error ? err.message : "invalid signature";
    console.error("[WEBHOOK] Signature error:", msg);
    return new NextResponse(`Webhook error: ${msg}`, { status: 400 });
  }

  console.log("[WEBHOOK] Event:", event.type);

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const email = session.customer_details?.email;
    if (!email) {
      console.warn("[WEBHOOK] No customer email on session:", session.id);
      return NextResponse.json({ received: true });
    }

    // 1) Line items + expand pentru metadata produs
    const lineItems = await stripe.checkout.sessions.listLineItems(session.id, {
      expand: ["data.price.product"],
      limit: 100,
    });

    // 2) Strângem toate atașamentele, cu dedup după pdfPath
    const attachments: { filename: string; content: Buffer }[] = [];
    const seen = new Set<string>();

    for (const item of lineItems.data) {
      const product = item.price?.product as Stripe.Product | null;
      let pdfPath = product?.metadata?.pdfPath as string | undefined;

      // Fallback: potrivire după titlu, dacă lipsește metadata
      if (!pdfPath && item.description) {
        const fallback = localProducts.find(p => p.title === item.description);
        if (fallback) pdfPath = fallback.pdfPath;
      }
      if (!pdfPath) {
        console.warn("[WEBHOOK] Missing pdfPath for item:", item.description);
        continue;
      }

      if (seen.has(pdfPath)) continue;
      seen.add(pdfPath);

      const abs = path.join(process.cwd(), "public", pdfPath.replace(/^\/+/, ""));
      if (!fs.existsSync(abs)) {
        console.error("[WEBHOOK] PDF not found:", abs);
        continue;
      }
      const file = fs.readFileSync(abs);
      attachments.push({ filename: path.basename(abs), content: file });
    }

    if (attachments.length === 0) {
      console.warn("[WEBHOOK] No attachments for session:", session.id);
      return NextResponse.json({ received: true });
    }

    const from = process.env.EMAIL_FROM || "Eroul <onboarding@resend.dev>";
    const htmlList = attachments.map(a => `<li>${a.filename}</li>`).join("");

    // ✅ Resend răspunde cu { data, error }, nu cu 'id' la rădăcină
    const { data, error } = await resend.emails.send({
      from,
      to: email,
      subject: "Comanda ta – fișierele PDF",
      html: `<p>Mulțumim pentru comandă!</p><p>În atașament găsești fișierele:</p><ul>${htmlList}</ul>`,
      attachments,
    });

    if (error) {
      console.error("[WEBHOOK] Resend error:", error);
    } else {
      console.log("[WEBHOOK] Email sent via Resend, id:", data?.id);
    }
  }

  return NextResponse.json({ received: true });
}
