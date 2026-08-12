import type { Metadata } from "next";
import Script from "next/script";
import { FloatingSocialButtons } from "@/components/FloatingSocialButtons";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { GOOGLE_ADS_ID, SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Pergole Sistemleri | Dekoratif Pergola",
    template: "%s | Dekoratif Pergola",
  },
  description:
    "Pergole sistemleri, motorlu ve bioklimatik pergole imalatı ile montaj. İstanbul başta olmak üzere Türkiye’nin her yerine profesyonel dış mekan çözümleri.",
  icons: {
    icon: "/assets/logo.png",
    apple: "/assets/logo.png",
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "tr_TR",
    images: [{ url: "/assets/logo.png" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/assets/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    // Google Search Console HTML tag doğrulama kodu (content değeri)
    // Vercel/hosting env: NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=xxxxxxxxxxxx
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-ads-tag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GOOGLE_ADS_ID}');
          `}
        </Script>
        <SiteHeader />
        {children}
        <FloatingSocialButtons />
        <SiteFooter />
      </body>
    </html>
  );
}
