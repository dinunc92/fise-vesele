import "./globals.css";
import { Inter } from "next/font/google";
import Providers from "./providers";
import SiteHeader from "@/components/SiteHeader";
import { ToastProvider } from "@/components/Toast";
import Link from "next/link";
import Image from "next/image";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Fise Vesele",
  description: "Fișe educative PDF – magazin",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro">
    <body className={`${inter.className} site-bg`}>
        <ToastProvider>
          <Providers>
            <SiteHeader />
            {children}
            <footer className="mt-16 border-t bg-yellow/90">
              <div className="container mx-auto px-4 py-10 grid gap-8 md:grid-cols-3">
                <div>
                  <div className="flex items-center gap-2">
                    <Image src="/logo.jpg" alt="Fise Vesele" width={28} height={28} />
                    <strong>Fise Vesele</strong>
                  </div>
                  <p className="mt-3 text-sm text-gray-600">
                    Fișe educative PDF gata de tipărit.
                  </p>
                  <div className="mt-3 flex gap-4 text-sm">
                    <a href="https://facebook.com/CONTUL_TAU" target="_blank" className="underline">Facebook</a>
                    <a href="https://instagram.com/CONTUL_TAU" target="_blank" className="underline">Instagram</a>
                  </div>
                </div>
                <div className="text-sm">
                  <h3 className="font-semibold">Companie</h3>
                  <ul className="mt-3 space-y-1 text-gray-700">
                    <li>SC Fise Vesele SRL</li>
                    <li>Tel: 0784 052 345</li>
                    <li>Email: contact@fise-vesele.ro</li>
                  </ul>
                </div>
                <div className="text-sm">
                  <h3 className="font-semibold">Informații</h3>
                  <ul className="mt-3 space-y-1 underline">
                    <li><Link href="/faq">Întrebări frecvente</Link></li>
                    <li><Link href="/termeni">Termeni și condiții</Link></li>
                    <li><Link href="/metode-plata">Metode de plată</Link></li>
                    <li><Link href="/politica-confidentialitate">Politica de confidențialitate</Link></li>
                    <li><Link href="/politica-retur">Politica de retur</Link></li>
                  </ul>
                </div>
              </div>
              <div className="border-t py-4 text-center text-xs text-gray-600">
                © {new Date().getFullYear()} Fise Vesele. Toate drepturile rezervate.
              </div>
            </footer>
          </Providers>
        </ToastProvider>
      </body>
    </html>
  );
}
