import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const RESEND_API_KEY = process.env.RESEND_API_KEY ?? "";
const EMAIL_FROM = process.env.EMAIL_FROM ?? 'Fise Vesele <onboarding@resend.dev>';
const EMAIL_TO = process.env.EMAIL_TO ?? 'contact@domeniul-tau.ro';

const resend = new Resend(RESEND_API_KEY);

export async function POST(req: NextRequest) {
  try {
    const form = await req.formData();
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();

    if (!name || !email || !message) {
      return NextResponse.json({ error: "missing_fields" }, { status: 400 });
    }
    if (!RESEND_API_KEY) {
      return NextResponse.json({ error: "missing_api_key" }, { status: 500 });
    }

    const subject = `Mesaj nou (Contact) — ${name}`;
    const html = `
      <div style="font-family:Inter,Arial,sans-serif;line-height:1.5">
        <h2>Formular Contact</h2>
        <p><b>Nume:</b> ${escapeHtml(name)}</p>
        <p><b>Email:</b> ${escapeHtml(email)}</p>
        <p><b>Mesaj:</b><br/>${escapeHtml(message).replace(/\n/g, "<br/>")}</p>
      </div>
    `;

    const result = await resend.emails.send({
      from: EMAIL_FROM,
      to: EMAIL_TO,
      subject,
      html,
      replyTo: email,
    });

    // Îngustăm tipul fără 'any'
    const sendErr = (result as { error?: { message?: string } | null }).error;
    const data = (result as { data?: { id?: string } | null }).data;

    if (sendErr) {
      const msg = typeof sendErr.message === "string" ? sendErr.message : "send_failed";
      return NextResponse.json({ error: "send_failed", details: msg }, { status: 500 });
    }

    return NextResponse.json({ ok: true, id: data?.id ?? null });
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    return NextResponse.json({ error: "server_error", details: msg }, { status: 500 });
  }
}

function escapeHtml(s: string): string {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
