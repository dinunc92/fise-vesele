type Props = { params: { slug: string } };

const content: Record<string, { title: string; body: string }> = {
  "cum-printezi-fișele-acasa": {
    title: "Cum printezi fișele acasă",
    body: `
    <p>Iată setările recomandate pentru printare...</p>
    <ul><li>Hârtie A4 90-120 g</li><li>Duplex: off</li><li>Calitate: standard</li></ul>
    `,
  },
  "organizarea-fișelor-pe-varste": {
    title: "Organizarea fișelor pe vârste",
    body: `
    <p>Pentru 3–4 ani, începe cu linii, culori, potriviri simple...</p>
    `,
  },
};

export default function TutorialPage({ params }: Props) {
  const post = content[params.slug];
  if (!post) return <main className="p-6">Articolul nu există.</main>;
  return (
    <main className="max-w-3xl mx-auto px-6 py-10 prose prose-neutral">
      <h1>{post.title}</h1>
      <div dangerouslySetInnerHTML={{ __html: post.body }} />
    </main>
  );
}
