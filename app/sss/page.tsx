import type { Metadata } from "next";
import Link from "next/link";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { FAQ_ITEMS } from "@/lib/faq";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Pergole SSS",
  description:
    "Pergole nedir, motorlu ve bioklimatik pergole, pergole fiyatları ve montaj hakkında sıkça sorulan sorular. Cevabınızı bulamazsanız WhatsApp’tan sorun.",
  path: "/sss",
});

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/sss#faq`,
      url: `${SITE_URL}/sss`,
      name: "Pergole Hakkında Sıkça Sorulan Sorular | Dekoratif Pergola",
      mainEntity: FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Sıkça Sorulan Sorular",
            item: `${SITE_URL}/sss`,
          },
        ],
      },
    },
  ],
};

export default function FaqPage() {
  return (
    <>
      <JsonLd data={schema} />
      <main className="container">
        <FaqSection
          headingLevel="h1"
          title="Pergole Hakkında Sıkça Sorulan Sorular"
          lead="Pergole sistemleri, montaj ve fiyatlandırma hakkında en çok merak edilenler."
        />
        <p className="section" style={{ paddingTop: 0, marginTop: "-12px" }}>
          <Link href="/hizmetler">Pergole hizmetlerimizi</Link> ve{" "}
          <Link href="/urunler">pergole modellerimizi</Link> inceleyebilir; teklif için{" "}
          <Link href="/iletisim">iletişime geçebilirsiniz</Link>.
        </p>
      </main>
    </>
  );
}
