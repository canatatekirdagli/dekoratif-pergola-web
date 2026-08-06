import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Hakkımızda | Pergole İmalatı",
  description:
    "Dekoratif Pergola misyonu, vizyonu ve değerleri. İstanbul başta olmak üzere Türkiye genelinde pergole imalatı, montaj ve cam balkon uygulamaları.",
  path: "/hakkimizda",
});

const schema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "Hakkımızda | Pergole İmalatı - Dekoratif Pergola",
  url: `${SITE_URL}/hakkimizda`,
  description:
    "Dekoratif Pergola misyonu, vizyonu, değerleri ve pergole imalatı hakkında kurumsal bilgi.",
  isPartOf: {
    "@type": "WebSite",
    name: "Dekoratif Pergola",
    url: SITE_URL,
  },
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Hakkımızda", item: `${SITE_URL}/hakkimizda` },
    ],
  },
};

const values = [
  {
    title: "Kalite",
    text: "Dayanıklı malzeme ve titiz işçilikle uzun ömürlü pergole sistemleri üretiyoruz.",
  },
  {
    title: "Güvenilirlik",
    text: "Keşiften montaja kadar şeffaf iletişim ve zamanında teslimat ile ilerliyoruz.",
  },
  {
    title: "Estetik",
    text: "Modern mimariye uyumlu, mekâna özel ve şık dış mekan çözümleri tasarlıyoruz.",
  },
  {
    title: "Müşteri Odaklılık",
    text: "İhtiyaca göre çözüm sunuyor, satış sonrası destekle yanınızda oluyoruz.",
  },
  {
    title: "Yenilik",
    text: "Motorlu ve bioklimatik pergole gibi güncel teknolojileri projelerinize taşıyoruz.",
  },
  {
    title: "Süreklilik",
    text: "Türkiye genelinde sürdürülebilir hizmet ve uzun vadeli iş ortaklığı hedefliyoruz.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={schema} />
      <main className="container section">
        <div className="card about-text">
          <div className="eyebrow">Kurumsal</div>
          <h1>Hakkımızda — Pergole İmalatı ve Montaj</h1>
          <p>
            Dekoratif Pergola olarak İstanbul başta olmak üzere Türkiye&apos;nin her yerine{" "}
            <strong>pergole sistemleri</strong>, motorlu pergole, bioklimatik pergole, cam balkon
            ve gölgelendirme uygulamalarında imalat ve montaj hizmeti sunuyoruz. Açılır kapanır
            pergole çözümleriyle dış mekanlarınızı dört mevsim kullanılabilir hale getiriyoruz.
          </p>
          <p>
            Ayrıca katlanır cam balkon imalatı, bioklimatik cam sistemleri, tente ve gölgelendirme
            sistemleri ile profesyonel pergole montaj hizmetleri de vermekteyiz.
          </p>
          <p>
            Firmamız, yaşam alanlarını daha konforlu, estetik ve kullanışlı hale getiren modern
            pergole, cam balkon ve gölgelendirme sistemleri alanında kaliteli üretim ve profesyonel
            uygulama hizmetleri sunmaktadır. Dayanıklı malzemeler ve ileri üretim teknolojileriyle
            imal edilen pergole sistemleri, katlanır cam balkon çözümleri, bioklimatik cam
            sistemleri, motorlu ve manuel tente uygulamaları ile dört mevsim kullanılabilen
            fonksiyonel yaşam alanları oluşturuyoruz.
          </p>
          <p>
            Konutlar, villalar, restoranlar, kafeler, oteller, iş yerleri ve ticari projeler için
            ihtiyaca özel tasarım, üretim ve montaj hizmetleri sağlayarak uzun ömürlü ve estetik
            çözümler geliştiriyoruz. Alanında uzman ekibimiz, keşiften projelendirmeye, üretimden
            montaja kadar tüm süreçleri titizlikle yönetirken kaliteli işçilik, zamanında teslimat
            ve müşteri memnuniyetini her zaman ön planda tutmaktadır.
          </p>
          <p>
            Modern mimariye uyum sağlayan şık tasarımlarımız sayesinde açık alanlarınızı daha
            işlevsel hale getirirken, güneş, yağmur ve rüzgâr gibi dış etkenlere karşı etkili koruma
            sunuyoruz. Uygun fiyat politikamız, güvenilir hizmet anlayışımız ve satış sonrası
            teknik destek çözümlerimizle pergole sistemleri, cam balkon ve gölgelendirme
            uygulamalarında uzun yıllar güvenle tercih edebileceğiniz profesyonel hizmet sunmaya
            devam ediyoruz.
          </p>
          <p>
            <Link href="/hizmetler">Pergole hizmetlerimizi</Link> ve{" "}
            <Link href="/urunler">pergole modellerimizi</Link> inceleyebilir;{" "}
            <Link href="/sss">sıkça sorulan sorulara</Link> göz atabilir veya teklif için{" "}
            <Link href="/iletisim">iletişim sayfamızdan</Link> bize ulaşabilirsiniz.
          </p>
        </div>

        <section className="about-mvv">
          <div className="mvv-grid">
            <article className="card mvv-card">
              <div className="feature-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
              </div>
              <h2>Misyonumuz</h2>
              <p>
                İnsanların açık yaşam alanlarını daha konforlu, güvenli ve estetik hale getirmek
                için ölçüye özel pergole sistemleri, cam balkon ve gölgelendirme çözümleri üretmek;
                keşiften montaja kadar profesyonel ve ulaşılabilir hizmet sunmaktır.
              </p>
            </article>
            <article className="card mvv-card">
              <div className="feature-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </div>
              <h2>Vizyonumuz</h2>
              <p>
                Türkiye genelinde pergole ve dış mekan sistemleri denildiğinde akla gelen, kalite
                ve güveniyle öne çıkan bir marka olmak; motorlu ve bioklimatik teknolojilerle
                modern yaşam alanlarının vazgeçilmez çözüm ortağı haline gelmektir.
              </p>
            </article>
          </div>

          <div className="values-block">
            <h2>Değerlerimiz</h2>
            <p className="values-lead">
              Çalışma anlayışımızı belirleyen temel ilkeler, her projede aynı standartı
              sürdürmemizi sağlar.
            </p>
            <div className="grid-3 values-grid">
              {values.map((value) => (
                <article className="card value-card" key={value.title}>
                  <h3>{value.title}</h3>
                  <p>{value.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
