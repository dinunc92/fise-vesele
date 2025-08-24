export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img src="/images/hero.jpg" alt="Fișe educative" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />
      </div>
      <div className="relative max-w-5xl mx-auto px-6 py-24 text-white">
        <h1 className="text-4xl sm:text-5xl font-bold">Fișe educative care fac învățarea distractivă</h1>
        <p className="mt-4 max-w-2xl text-white/90">Pachete PDF gata de tipărit pentru grădiniță și acasă.</p>
        <div className="mt-8 flex gap-4">
          <a href="#pachete" className="rounded-2xl bg-white text-black px-5 py-3 hover:bg-white/90">Vezi pachetele</a>
          <a href="/faq" className="rounded-2xl border border-white/30 bg-white/10 px-5 py-3 backdrop-blur hover:bg-white/20">Întrebări frecvente</a>
        </div>
      </div>
    </section>
  );
}
