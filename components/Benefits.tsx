export default function Benefits() {
  const items = [
    { t: "Ilustrații prietenoase", d: "Design clar și atractiv pentru copii." },
    { t: "PDF gata de tipărit", d: "Primești imediat pe e-mail, fără conturi." },
    { t: "Creat cu pedagogi", d: "Conținut structurat pe vârste / teme." },
  ];
  const accents = ["from-pink-400 to-indigo-400","from-amber-400 to-rose-400","from-sky-400 to-emerald-400"];
  return (
    <section className="max-w-5xl mx-auto px-6 py-12 grid gap-6 sm:grid-cols-3">
      {items.map((it, i) => (
        <div key={it.t} className="card p-5 bg-white">
          <div className={`h-1.5 w-14 rounded-full bg-gradient-to-r ${accents[i%accents.length]} mb-3`} />
          <h3 className="text-lg font-semibold">{it.t}</h3>
          <p className="mt-2 text-sm text-gray-600">{it.d}</p>
        </div>
      ))}
    </section>
  );
}
