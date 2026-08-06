import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sayfa Bulunamadı",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <main className="container section">
      <div className="card">
        <h1>Sayfa bulunamadı</h1>
        <p>Aradığınız sayfa taşınmış veya kaldırılmış olabilir.</p>
        <p>
          <Link className="btn" href="/">
            Pergole sistemleri ana sayfasına dön
          </Link>
        </p>
      </div>
    </main>
  );
}
