export const SITE_URL = "https://www.dekoratifpergola.com";
export const SITE_NAME = "Dekoratif Pergola";

/** Google Ads / gtag.js izleme kimliği */
export const GOOGLE_ADS_ID = "AW-18381134729";

/** İletişim sayfası dönüşüm etiketi (sayfa yükleme) */
export const GOOGLE_ADS_CONTACT_CONVERSION = `${GOOGLE_ADS_ID}/uBk3CJvMnd8cEIm357xE`;

export const PHONE_PRIMARY_DISPLAY = "+90 542 621 06 25";
export const PHONE_PRIMARY_E164 = "+905426210625";
export const PHONE_SECONDARY_DISPLAY = "+90 543 908 80 38";
export const PHONE_SECONDARY_E164 = "+905439088038";

export function buildTelHref(e164: string): string {
  return `tel:${e164.replace(/\s/g, "")}`;
}

/** @deprecated Use PHONE_PRIMARY_* */
export const PHONE_DISPLAY = PHONE_PRIMARY_DISPLAY;
/** @deprecated Use PHONE_PRIMARY_* */
export const PHONE_E164 = PHONE_PRIMARY_E164;

export const WHATSAPP_URL = `https://wa.me/${PHONE_SECONDARY_E164.replace("+", "")}?text=Merhaba%20Dekoratif%20Pergola,%20bilgi%20almak%20istiyorum.`;

export const INSTAGRAM_URL = "https://www.instagram.com/dekoratifcampergole";

export const NAV_ITEMS = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/hizmetler", label: "Hizmetler" },
  { href: "/urunler", label: "Ürünler" },
  { href: "/sss", label: "SSS" },
  { href: "/iletisim", label: "İletişim" },
] as const;

export const GALLERY_IMAGES = [
  {
    src: "https://firmarehberajansi.com/img/748478874878401402101210401-.jpeg",
    alt: "Bahçede uygulanan modern pergole sistemi",
  },
  {
    src: "https://firmarehberajansi.com/img/478841877480210210211-.jpeg",
    alt: "Villada montajı tamamlanan motorlu pergole",
  },
  {
    src: "https://firmarehberajansi.com/img/12015404154415845102548012284-.jpeg",
    alt: "Açılır kapanır pergole dış mekan uygulaması",
  },
  {
    src: "https://firmarehberajansi.com/img/10441041864511045140410-.jpeg",
    alt: "Cam balkon ve pergole entegrasyon örneği",
  },
  {
    src: "https://firmarehberajansi.com/img/5418412384136451-.jpeg",
    alt: "Bioklimatik pergole sistem detayı",
  },
  {
    src: "https://firmarehberajansi.com/img/87451894514851-.jpeg",
    alt: "Tente ve gölgelendirme sistemi uygulaması",
  },
  {
    src: "https://firmarehberajansi.com/img/86414154110120-.jpeg",
    alt: "Restoran terasında pergole montajı",
  },
  {
    src: "https://firmarehberajansi.com/img/74851874518451-.jpeg",
    alt: "Konut balkonunda katlanır cam ve pergole çözümü",
  },
] as const;
