export default function Gallery() {
  const imgs = [
    "/images/sample-1.jpg",
    "/images/sample-2.jpg",
    "/images/sample-3.jpg",
    "/images/sample-4.jpg",
    "/images/sample-5.jpg",
    "/images/sample-6.jpg",
  ];
  return (
    <section className="max-w-5xl mx-auto px-6 py-12">
      <h2 className="text-2xl font-bold mb-6">Cum arată fișele</h2>
      <div className="grid gap-4 grid-cols-2 sm:grid-cols-3">
        {imgs.map(src => (
          <div key={src} className="aspect-[2/3] overflow-hidden rounded-2xl border bg-white">
            <img src={src} alt="" className="h-full w-full object-cover hover:scale-105 transition-transform" />
          </div>
        ))}
      </div>
    </section>
  );
}
