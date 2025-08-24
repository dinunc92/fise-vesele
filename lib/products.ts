export type Product = {
  id: string;
  title: string;
  price: number;   // RON
  pdfPath: string;
  image: string;
};

export const products: Product[] = [
  {
    id: "fisa-3-4-ani",
    title: "Fișe 3-4 ani",
    price: 39,
    pdfPath: "/pdfs/fise-3-4-ani.pdf",
    image: "/images/products/fise-3-4-ani.jpg"
  },
  {
    id: "fise-4-5-ani",
    title: "Fișe 4–5 ani",
    price: 49,
    pdfPath: "/pdfs/fise-4-5.pdf",
    image: "/images/products/fise-4-5-ani.jpg"
  },
  {
    id: "fise-5-6-ani",
    title: "Fișe 5–6 ani",
    price: 59,
    pdfPath: "/pdfs/fise-5-6.pdf",
    image: "/images/products/fise-5-6-ani.jpg"
  }
];
