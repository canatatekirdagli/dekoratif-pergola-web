import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Pergole Modelleri | Motorlu ve Bioklimatik",
  description:
    "Motorlu pergole, bioklimatik pergole ve sürme cam sistem modellerimizi inceleyin. Ölçüye özel pergole uygulaması için teklif alın.",
  path: "/urunler",
});

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      name: "Pergole Modelleri | Motorlu ve Bioklimatik - Dekoratif Pergola",
      url: `${SITE_URL}/urunler`,
      description: "Motorlu pergole, bioklimatik pergole ve sürme cam sistem modelleri.",
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Ürünler", item: `${SITE_URL}/urunler` },
        ],
      },
    },
    {
      "@type": "Product",
      name: "Motorlu Pergole",
      description:
        "Uzaktan kumandalı motorlu pergole sistemi ile pratik kullanım ve yüksek dayanım.",
      brand: { "@type": "Brand", name: "Dekoratif Pergola" },
      image: "https://firmarehberajansi.com/img/e74ce1cb4dc76ffe4170e70c06d05648.jpeg",
      url: `${SITE_URL}/urunler#motorlu-pergole`,
    },
    {
      "@type": "Product",
      name: "Bioklimatik Pergole",
      description:
        "Ayarlanabilir paneller ile iklim kontrolü sağlayan bioklimatik pergole tavan sistemi.",
      brand: { "@type": "Brand", name: "Dekoratif Pergola" },
      image: "https://firmarehberajansi.com/img/e9bd651c4604355594d41eb24ee960da.jpeg",
      url: `${SITE_URL}/urunler#bioklimatik-pergole`,
    },
  ],
};

const products = [
  {
    id: "motorlu-pergole",
    title: "Motorlu Pergole",
    text: "Uzaktan kumandalı sistem ile pratik kullanım ve yüksek dayanım.",
    src: "https://firmarehberajansi.com/img/e74ce1cb4dc76ffe4170e70c06d05648.jpeg",
    alt: "Uzaktan kumandalı motorlu pergole sistemi",
  },
  {
    id: "bioklimatik-pergole",
    title: "Bioklimatik Pergole",
    text: "Ayarlanabilir paneller ile iklim kontrolünde üst düzey konfor.",
    src: "https://firmarehberajansi.com/img/e9bd651c4604355594d41eb24ee960da.jpeg",
    alt: "Ayarlanabilir panelli bioklimatik pergole tavan",
  },
  {
    id: "surme-cam-sistem",
    title: "Sürme Cam Sistem",
    text: "Manzara kaybı olmadan rüzgar ve yağmur koruması sağlar.",
    src: "https://firmarehberajansi.com/img/2dac279bf4f21ca70fca2dd296c9efa9.jpeg",
    alt: "Manzarayı kapatmayan sürme cam balkon sistemi",
  },
];

export default function ProductsPage() {
  return (
    <>
      <JsonLd data={schema} />
      <main className="container section">
        <h1>Pergole Modelleri ve Ürünler</h1>
        <p>
          İhtiyacınıza göre motorlu pergole, bioklimatik pergole ve cam sistem seçeneklerini
          sunuyoruz. <Link href="/hizmetler#pergole-montaji">Pergole montaj hizmetlerimizi</Link>{" "}
          inceleyin, <Link href="/sss">pergole SSS</Link> sayfasına bakın veya{" "}
          <Link href="/iletisim">fiyat teklifi için iletişime geçin</Link>.
        </p>
        <div className="grid-3">
          {products.map((product) => (
            <article className="card product-item" key={product.id} id={product.id}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={product.src} width={400} height={300} alt={product.alt} loading="lazy" />
              <h2>{product.title}</h2>
              <p>{product.text}</p>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}
