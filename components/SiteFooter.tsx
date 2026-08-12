import Link from "next/link";
import { InstagramIcon } from "@/components/InstagramIcon";
import {
  buildTelHref,
  INSTAGRAM_URL,
  PHONE_PRIMARY_DISPLAY,
  PHONE_PRIMARY_E164,
  PHONE_SECONDARY_DISPLAY,
  PHONE_SECONDARY_E164,
} from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <nav className="footer-nav" aria-label="Alt menü">
          <Link href="/">Ana Sayfa</Link>
          <Link href="/hakkimizda">Hakkımızda</Link>
          <Link href="/hizmetler">Pergole Hizmetleri</Link>
          <Link href="/urunler">Pergole Modelleri</Link>
          <Link href="/sss">Sıkça Sorulan Sorular</Link>
          <Link href="/iletisim">İletişim</Link>
        </nav>
        <p className="footer-social">
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <InstagramIcon />
            Instagram
          </a>
        </p>
        <p>© 2026 Dekoratif Pergola. Tüm hakları saklıdır.</p>
        <p className="footer-contact">
          Tel:{" "}
          <a href={buildTelHref(PHONE_PRIMARY_E164)}>{PHONE_PRIMARY_DISPLAY}</a>
          {" - "}
          <a href={buildTelHref(PHONE_SECONDARY_E164)}>{PHONE_SECONDARY_DISPLAY}</a>
        </p>
      </div>
    </footer>
  );
}
