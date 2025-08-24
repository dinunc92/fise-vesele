export default function PoliticaConfidentialitate() {
  return (
    <main className="container mx-auto px-4 py-10 prose prose-neutral">
      <h1 className="text-3xl font-bold mb-3">Politica de confidențialitate</h1>
      <p>Respectăm confidențialitatea datelor tale. Prelucrăm doar datele necesare livrării comenzii.</p>
      <h2>Date colectate</h2>
      <ul>
        <li>Nume, e-mail (din formularul de contact/checkout)</li>
        <li>Date tranzacție (procesate de Stripe)</li>
      </ul>
      <h2>Drepturi</h2>
      <p>Ne poți solicita oricând acces, rectificare sau ștergere: contact@domeniul-tau.ro</p>
    </main>
  );
}
