import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { InstagramIcon } from "@/components/InstagramIcon";
import { JsonLd } from "@/components/JsonLd";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { buildPageMetadata } from "@/lib/seo";
import {
  buildTelHref,
  GOOGLE_ADS_CONTACT_CONVERSION,
  INSTAGRAM_URL,
  PHONE_PRIMARY_DISPLAY,
  PHONE_PRIMARY_E164,
  PHONE_SECONDARY_DISPLAY,
  PHONE_SECONDARY_E164,
  SITE_URL,
  WHATSAPP_URL,
} from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "İletişim | Pergole Teklifi Alın",
  description:
    "Pergole sistemleri için keşif ve teklif alın. Dekoratif Pergola ile WhatsApp veya telefon üzerinden hemen iletişime geçin: +90 542 621 06 25.",
  path: "/iletisim",
});

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      name: "İletişim | Pergole Teklifi Alın - Dekoratif Pergola",
      url: `${SITE_URL}/iletisim`,
      description: "Pergole sistemleri için keşif ve teklif iletişimi.",
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "İletişim", item: `${SITE_URL}/iletisim` },
        ],
      },
    },
    {
      "@type": "LocalBusiness",
      name: "Dekoratif Pergola",
      url: `${SITE_URL}/`,
      telephone: "+905426210625",
      image: `${SITE_URL}/assets/logo.png`,
      sameAs: [INSTAGRAM_URL],
      areaServed: "Türkiye",
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+905426210625",
          contactType: "customer service",
          availableLanguage: ["Turkish"],
        },
        {
          "@type": "ContactPoint",
          telephone: "+905439088038",
          contactType: "customer service",
          availableLanguage: ["Turkish"],
        },
      ],
    },
  ],
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={schema} />
      <Script id="google-ads-contact-conversion" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('event', 'conversion', {'send_to': '${GOOGLE_ADS_CONTACT_CONVERSION}'});
        `}
      </Script>
      <main className="container section">
        <div className="contact-grid">
          <section className="card">
            <h1>Pergole Teklifi ve İletişim</h1>
            <p>
              Pergole sistemleri, motorlu pergole, bioklimatik pergole veya cam balkon projeleriniz
              için bizimle iletişime geçin. Keşif ve teklif sürecini hızlıca başlatalım.
            </p>
            <div className="contact-list">
              <div>
                <strong>Firma:</strong> Dekoratif Pergola
              </div>
              <div>
                <strong>Telefon:</strong>{" "}
                <a className="contact-phone-link" href={buildTelHref(PHONE_PRIMARY_E164)}>
                  {PHONE_PRIMARY_DISPLAY}
                </a>
                {" - "}
                <a className="contact-phone-link" href={buildTelHref(PHONE_SECONDARY_E164)}>
                  {PHONE_SECONDARY_DISPLAY}
                </a>
              </div>
              <div>
                <strong>Instagram:</strong>{" "}
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                  @dekoratifcampergole
                </a>
              </div>
            </div>
            <p>
              Hizmetlerimizi görmek için <Link href="/hizmetler">pergole hizmetleri</Link>,{" "}
              <Link href="/urunler">pergole modelleri</Link> ve{" "}
              <Link href="/sss">sıkça sorulan sorular</Link> sayfalarını ziyaret edebilirsiniz.
            </p>
          </section>

          <aside className="card contact-quick">
            <div className="contact-quick-top">
              <div className="whatsapp-badge">
                <WhatsAppIcon />
              </div>
              <div>
                <h2>Hızlı İletişim</h2>
                <p>WhatsApp üzerinden anında ulaşın</p>
              </div>
            </div>
            <div className="contact-quick-body">
              <p>
                Pergole, bioklimatik tavan, cam balkon ve gölgelendirme sistemleri hakkında bilgi
                almak veya teklif istemek için bize hemen yazabilirsiniz.
              </p>
              <div className="contact-actions">
                <a
                  className="contact-btn whatsapp-btn"
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon />
                  WhatsApp ile Yaz
                </a>
                <a
                  className="contact-btn phone-btn"
                  href={buildTelHref(PHONE_PRIMARY_E164)}
                  aria-label={`${PHONE_PRIMARY_DISPLAY} numarasini ara`}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                  </svg>
                  {PHONE_PRIMARY_DISPLAY}
                </a>
                <a
                  className="contact-btn phone-btn"
                  href={buildTelHref(PHONE_SECONDARY_E164)}
                  aria-label={`${PHONE_SECONDARY_DISPLAY} numarasini ara`}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                  </svg>
                  {PHONE_SECONDARY_DISPLAY}
                </a>
                <a
                  className="contact-btn instagram-btn"
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <InstagramIcon />
                  Instagram
                </a>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </>
  );
}
