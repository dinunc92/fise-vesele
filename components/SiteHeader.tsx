"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { CartStatus } from "@/components/CartStatus";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Bară cu degrade turcoaz → mov, text alb */}
      <header className="sticky top-0 z-50 border-b text-white bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500">
        {/* MENIU MAI ÎNGUST — ajustează max-w după gust (ex. 820 / 900) */}
        <nav className="mx-auto w-full max-w-[860px] px-3 py-2 flex items-center gap-4">
          {/* Logo + TEXT COMPLET → Acasă */}
          <Link href="/" className="flex items-center gap-2 shrink-0" aria-label="Acasă">
            <Image src="/logo.svg" alt="Fise Vesele" width={24} height={24} priority />
            <span className="font-semibold whitespace-nowrap drop-shadow">Fise Vesele</span>
          </Link>

          {/* Coș (poziționat după logo, vizibil pe desktop) */}
          <div className="hidden md:block">
            <CartStatus />
          </div>

          {/* Dreapta: Contact + hamburger mobil */}
          <div className="ml-auto flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden md:inline-block underline underline-offset-4 hover:opacity-90 text-sm"
            >
              Contact
            </Link>
            <button
              className="md:hidden rounded-lg border border-white/50 px-3 py-1.5 hover:bg-white/10"
              aria-label="Deschide meniul"
              onClick={() => setOpen(true)}
              type="button"
            >
              ☰
            </button>
          </div>
        </nav>
      </header>

      {/* Meniu mobil cu același degrade */}
      {open && (
        <>
          <div
            className="fixed inset-0 z-50 bg-black/50 animate-fadeIn"
            onClick={() => setOpen(false)}
          />
          <aside className="fixed right-0 top-0 z-50 h-dvh w-72 text-white p-5 animate-slideIn bg-gradient-to-b from-cyan-400 via-sky-400 to-violet-500">
            <div className="flex items-center justify-between">
              <span className="font-semibold">Meniu</span>
              <button
                className="rounded-lg border border-white/50 px-3 py-1 hover:bg-white/10"
                onClick={() => setOpen(false)}
                type="button"
              >
                ✕
              </button>
            </div>
            <nav className="mt-6 grid gap-4">
              <CartStatus />
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="underline underline-offset-4 hover:opacity-90"
              >
                Contact
              </Link>
            </nav>
          </aside>
        </>
      )}
    </>
  );
}
