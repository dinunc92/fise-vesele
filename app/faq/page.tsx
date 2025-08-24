export default function FAQPage() {
  const items = [
    { q: "Cum primesc fișierele după plată?", a: "Primești automat un e-mail cu PDF-urile atașate. Verifică și Spam/Promotions." },
    { q: "Pot descărca de pe telefon?", a: "Da, dar recomandăm laptop/desktop pentru tipărire ușoară." },
    { q: "Ce metode de plată acceptați?", a: "Plăți cu cardul prin Stripe." },
    { q: "Pot returna un PDF?", a: "Fișierele digitale nu se returnează după livrare. Dacă ai o problemă, contactează-ne." },
  ];
  const colors = ["bg-indigo-50 border-indigo-200", "bg-amber-50 border-amber-200", "bg-emerald-50 border-emerald-200", "bg-sky-50 border-sky-200"];
  return (
    <main className="container mx-auto px-4 py-10 max-w-3xl">
      <h1 className="text-3xl font-bold mb-6">Întrebări frecvente</h1>
      <div className="space-y-3">
        {items.map((it, i) => (
          <details key={it.q} className={`group rounded-2xl border p-4 ${colors[i % colors.length]}`}>
            <summary className="cursor-pointer font-medium list-none">{it.q}</summary>
            <div className="mt-2 text-gray-800">{it.a}</div>
          </details>
        ))}
      </div>
    </main>
  );
}
