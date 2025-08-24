export default function MetodePlata() {
  return (
    <main className="container mx-auto px-4 py-10 prose prose-neutral">
      <h1 className="text-3xl font-bold mb-3">Metode de plată</h1>
      <p>Acceptăm plăți cu cardul prin Stripe (Visa, Mastercard, etc.).</p>
      <h2>Securitatea plăților</h2>
      <p>Procesarea se face de către Stripe pe pagini securizate. Nu stocăm datele cardului.</p>
      <h2>Chitanță</h2>
      <p>Primești chitanță pe e-mail de la Stripe.</p>
    </main>
  );
}
