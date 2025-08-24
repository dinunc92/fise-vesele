"use client";

import { useState } from "react";
import Button from "@/components/Button";

type SendState = "idle" | "sending" | "sent" | "error";

export default function ContactPage() {
  const [state, setState] = useState<SendState>("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    setErrorMsg(null);

    const form = new FormData(e.currentTarget);

    try {
      const res = await fetch("/api/contact", { method: "POST", body: form });
      if (res.ok) {
        setState("sent");
        e.currentTarget.reset();
      } else {
        const data: { error?: string; details?: string } | null =
          await res.json().catch(() => null);
        setErrorMsg(data?.details ?? data?.error ?? "Eroare la trimitere.");
        setState("error");
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setErrorMsg(msg);
      setState("error");
    }
  }

  return (
    <main className="container mx-auto px-4 py-10 max-w-xl">
      <h1 className="text-3xl font-bold mb-3">Contact</h1>
      <p className="text-gray-600 mb-6">
        Ai o întrebare? Scrie-ne și îți răspundem rapid.
      </p>

      {state === "sent" && (
        <div className="mb-4 rounded-xl border bg-green-50 p-3 text-sm text-green-800">
          Mulțumim! Mesajul a fost trimis.
        </div>
      )}
      {state === "error" && (
        <div className="mb-4 rounded-xl border bg-rose-50 p-3 text-sm text-rose-700">
          Trimiterea a eșuat: {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="mx-auto w-64 sm:w-72">
          <input
            name="name"
            className="w-full border rounded-lg p-2 h-9 text-sm"
            placeholder="Nume"
            required
          />
          <input
            name="email"
            type="email"
            className="w-full border rounded-lg p-2 h-9 text-sm mt-3"
            placeholder="Email"
            required
          />
          <textarea
            name="message"
            className="w-full border rounded-lg p-2 text-sm mt-3"
            rows={4}
            placeholder="Mesajul tău..."
            required
          />
          <div className="mt-3">
            <Button type="submit" disabled={state === "sending"}>
              {state === "sending" ? "Se trimite…" : "Trimite"}
            </Button>
          </div>
        </div>
      </form>
    </main>
  );
}
