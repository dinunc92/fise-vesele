import Link from "next/link";

const tutorials = [
  { slug: "cum-printezi-fișele-acasa", title: "Cum printezi fișele acasă", excerpt: "Ghid rapid: hârtie, imprimantă, setări..." },
  { slug: "organizarea-fișelor-pe-varste", title: "Organizarea fișelor pe vârste", excerpt: "Cum alegi activitățile potrivite..." },
];

export default function TutorialePage() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-6">Tutoriale</h1>
      <div className="grid gap-6 sm:grid-cols-2">
        {tutorials.map(t => (
          <Link key={t.slug} href={`/tutoriale/${t.slug}`} className="rounded-2xl border p-5 hover:shadow">
            <h3 className="text-lg font-semibold">{t.title}</h3>
            <p className="text-sm text-gray-600 mt-2">{t.excerpt}</p>
            <span className="text-sm mt-3 inline-block underline">Citește</span>
          </Link>
        ))}
      </div>
    </main>
  );
}
