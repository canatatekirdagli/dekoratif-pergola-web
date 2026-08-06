import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Pergole Hizmetleri | Montaj ve İmalat",
  description:
    "Pergole sistemleri, bioklimatik pergole, cam kapatma, keşif-projelendirme ve pergole montaj hizmetleri. Türkiye genelinde profesyonel uygulama.",
  path: "/hizmetler",
});

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      name: "Pergole Hizmetleri | Montaj ve İmalat - Dekoratif Pergola",
      url: `${SITE_URL}/hizmetler`,
      description: "Pergole sistemleri, bioklimatik pergole, cam kapatma ve montaj hizmetleri.",
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Hizmetler", item: `${SITE_URL}/hizmetler` },
        ],
      },
    },
    {
      "@type": "Service",
      name: "Pergole Sistemleri",
      serviceType: "Pergole imalatı ve montajı",
      provider: {
        "@type": "LocalBusiness",
        name: "Dekoratif Pergola",
        telephone: "+905426210625",
        url: `${SITE_URL}/`,
      },
      areaServed: {
        "@type": "Country",
        name: "Türkiye",
      },
      description: "Sabit ve hareketli pergole sistemleri ile dört mevsim dış mekan konforu.",
      url: `${SITE_URL}/hizmetler#pergole-sistemleri`,
    },
    {
      "@type": "Service",
      name: "Bioklimatik Pergole",
      serviceType: "Bioklimatik pergole uygulaması",
      provider: {
        "@type": "LocalBusiness",
        name: "Dekoratif Pergola",
        telephone: "+905426210625",
        url: `${SITE_URL}/`,
      },
      areaServed: {
        "@type": "Country",
        name: "Türkiye",
      },
      description: "Işık ve hava kontrolü sağlayan bioklimatik pergole çözümleri.",
      url: `${SITE_URL}/hizmetler#bioklimatik-pergole`,
    },
    {
      "@type": "Service",
      name: "Pergole Montajı",
      serviceType: "Pergole montaj hizmeti",
      provider: {
        "@type": "LocalBusiness",
        name: "Dekoratif Pergola",
        telephone: "+905426210625",
        url: `${SITE_URL}/`,
      },
      areaServed: {
        "@type": "Country",
        name: "Türkiye",
      },
      description: "Uzman ekiplerle hızlı, temiz ve güvenli pergole montaj süreci.",
      url: `${SITE_URL}/hizmetler#pergole-montaji`,
    },
  ],
};

const services = [
  {
    id: "pergole-sistemleri",
    title: "Pergole Sistemleri",
    text: "Sabit ve hareketli pergole sistemleri ile dört mevsim konfor.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 10h18" />
        <path d="M5 10V7a2 2 0 012-2h10a2 2 0 012 2v3" />
        <path d="M7 10v8" />
        <path d="M17 10v8" />
        <path d="M4 18h16" />
      </svg>
    ),
  },
  {
    id: "bioklimatik-pergole",
    title: "Bioklimatik Pergole",
    text: "Işık ve hava kontrolü sağlayan akıllı bioklimatik pergole uygulamaları.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2" />
        <path d="M12 20v2" />
        <path d="M4.9 4.9l1.4 1.4" />
        <path d="M17.7 17.7l1.4 1.4" />
        <path d="M2 12h2" />
        <path d="M20 12h2" />
        <path d="M4.9 19.1l1.4-1.4" />
        <path d="M17.7 6.3l1.4-1.4" />
      </svg>
    ),
  },
  {
    id: "cam-kapatma-sistemleri",
    title: "Cam Kapatma Sistemleri",
    text: "Sürme ve katlanır cam seçenekleriyle alan verimliliği.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M3 10h18" />
        <path d="M12 10v10" />
      </svg>
    ),
  },
  {
    id: "kesif-ve-projelendirme",
    title: "Keşif ve Projelendirme",
    text: "Yerinde analiz ile ölçüye özel pergole tasarımı ve teknik planlama.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
        <rect x="9" y="3" width="6" height="4" rx="1" />
        <path d="M9 12h6" />
        <path d="M9 16h6" />
      </svg>
    ),
  },
  {
    id: "pergole-montaji",
    title: "Pergole Montajı",
    text: "Uzman ekiplerle hızlı, temiz ve güvenli pergole montaj süreci.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
  {
    id: "bakim-ve-destek",
    title: "Bakım ve Destek",
    text: "Uzun ömürlü kullanım için periyodik kontrol ve servis desteği.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09a1.65 1.65 0 00-1-1.51 1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09a1.65 1.65 0 001.51-1 1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
      </svg>
    ),
  },
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={schema} />
      <main className="container section">
        <h1>Pergole Sistemleri ve Hizmetlerimiz</h1>
        <p>
          Pergole imalatından montaja, bioklimatik çözümlerden cam kapatma sistemlerine kadar dış
          mekan ihtiyaçlarınız için uçtan uca hizmet sunuyoruz.{" "}
          <Link href="/urunler#motorlu-pergole">Motorlu pergole</Link> ve{" "}
          <Link href="/urunler#bioklimatik-pergole">bioklimatik pergole</Link> modellerimizi
          inceleyebilir, <Link href="/sss">sıkça sorulan sorulara</Link> bakabilir veya{" "}
          <Link href="/iletisim">teklif almak için iletişime geçebilirsiniz</Link>
          .
        </p>
        <div className="grid-3">
          {services.map((service) => (
            <article className="card service-item" key={service.id} id={service.id}>
              <div className="feature-icon" aria-hidden="true">
                {service.icon}
              </div>
              <h2>{service.title}</h2>
              <p>{service.text}</p>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}
