import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { HeroVideo } from "@/components/HeroVideo";
import { ProjectGallery } from "@/components/ProjectGallery";
import { ProjectVideos } from "@/components/ProjectVideos";
import { Testimonials } from "@/components/Testimonials";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { PROJECT_VIDEOS } from "@/lib/videos";

export const metadata: Metadata = buildPageMetadata({
  title: "Pergole Sistemleri | Dekoratif Pergola",
  description:
    "Pergole sistemleri, motorlu ve bioklimatik pergole imalatı ile montaj. İstanbul başta olmak üzere Türkiye’nin her yerine profesyonel dış mekan çözümleri.",
  path: "/",
  absoluteTitle: true,
  image: PROJECT_VIDEOS[0].poster,
  imageAlt: "Dekoratif Pergola pergole proje videosundan kare",
});

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Dekoratif Pergola",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/assets/logo.png`,
      },
      telephone: ["+905426210625", "+905439088038"],
      sameAs: ["https://www.instagram.com/dekoratifcampergole"],
      areaServed: {
        "@type": "Country",
        name: "Türkiye",
      },
    },
    {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#localbusiness`,
      name: "Dekoratif Pergola",
      url: SITE_URL,
      image: [`${SITE_URL}/assets/logo.png`, `${SITE_URL}${PROJECT_VIDEOS[0].poster}`],
      telephone: "+905426210625",
      sameAs: ["https://www.instagram.com/dekoratifcampergole"],
      areaServed: [
        { "@type": "City", name: "İstanbul" },
        { "@type": "Country", name: "Türkiye" },
      ],
      description:
        "Pergole sistemleri, cam balkon, bioklimatik cam ve gölgelendirme sistemleri imalatı ile montaj hizmetleri.",
      parentOrganization: { "@id": `${SITE_URL}/#organization` },
      makesOffer: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Pergole Sistemleri",
            url: `${SITE_URL}/hizmetler#pergole-sistemleri`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Motorlu Pergole",
            url: `${SITE_URL}/urunler#motorlu-pergole`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Bioklimatik Pergole",
            url: `${SITE_URL}/urunler#bioklimatik-pergole`,
          },
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Dekoratif Pergola",
      inLanguage: "tr-TR",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: SITE_URL,
      name: "Pergole Sistemleri | Dekoratif Pergola",
      description:
        "Pergole sistemleri, motorlu ve bioklimatik pergole imalatı ile montaj hizmetleri.",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#localbusiness` },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${SITE_URL}${PROJECT_VIDEOS[0].poster}`,
      },
    },
    ...PROJECT_VIDEOS.slice(0, 4).map((video) => ({
      "@type": "VideoObject",
      name: video.title,
      description: `${video.title} - Dekoratif Pergola uygulama örneği`,
      thumbnailUrl: `${SITE_URL}${video.poster}`,
      contentUrl: `${SITE_URL}${video.src}`,
      publisher: { "@id": `${SITE_URL}/#organization` },
    })),
  ],
};

const whyUs = [
  {
    title: "Deneyim ve Güven",
    text: "Pergole imalatı ve montajında edindiğimiz tecrübe ile konut ve ticari projelerde güvenilir çözümler sunuyoruz.",
  },
  {
    title: "Kaliteli Malzeme",
    text: "Dayanıklı profil ve sistemlerle uzun ömürlü pergole, cam balkon ve gölgelendirme uygulamaları üretiyoruz.",
  },
  {
    title: "Estetik Tasarım",
    text: "Modern çizgiyi mekânın mimarisine uyarlayarak şık ve fonksiyonel dış alanlar oluşturuyoruz.",
  },
  {
    title: "Uzman Ekip",
    text: "Keşiften montaja kadar planlı, temiz ve güvenli işçilikle projeleri tamamlıyoruz.",
  },
  {
    title: "Ölçüye Özel Üretim",
    text: "Her proje için ölçüye, kullanıma ve mimariye uygun motorlu veya bioklimatik pergole çözümleri geliştiriyoruz.",
  },
  {
    title: "Zamanında Teslim",
    text: "Söz verdiğimiz sürede teslim, kaliteli montaj ve satış sonrası destekle memnuniyeti kalıcı hale getiriyoruz.",
  },
];

export default function HomePage() {
  const bannerPoster = PROJECT_VIDEOS[2].poster;

  return (
    <>
      <JsonLd data={schema} />
      <main>
        <HeroVideo
          brand="Dekoratif Pergola"
          title="Pergole Sistemleri ile Dış Mekânlarınıza Zarafet Katın"
          description="İstanbul başta olmak üzere Türkiye’nin her yerinde motorlu pergole, bioklimatik pergole, cam balkon ve gölgelendirme sistemleriyle estetik, dayanıklılık ve konforu bir araya getiriyoruz."
        />

        <div className="container">
          <section className="section home-split">
            <div className="home-split-media">
              <video
                className="home-split-video"
                src={PROJECT_VIDEOS[1].src}
                poster={PROJECT_VIDEOS[1].poster}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label={PROJECT_VIDEOS[1].title}
              />
            </div>
            <div className="home-split-content">
              <h2>Estetik ile Konforun Buluştuğu Pergole Sistemleri</h2>
              <p>
                Dekoratif Pergola olarak açılır kapanır pergole, motorlu pergole ve bioklimatik
                sistemlerle yaşam alanlarınızı dört mevsim kullanılabilir hale getiriyoruz. Kaliteli
                üretim, profesyonel montaj ve satış sonrası destekle projelerinizi baştan sona
                yönetiyoruz.
              </p>
              <p>
                Villa, konut, restoran ve ticari mekânlar için ölçüye özel çözümler sunuyoruz.{" "}
                <Link href="/hizmetler">Pergole sistemleri hizmetlerimizi</Link>,{" "}
                <Link href="/urunler#motorlu-pergole">motorlu pergole</Link> ve{" "}
                <Link href="/urunler#bioklimatik-pergole">bioklimatik pergole</Link> modellerimizi
                inceleyebilir; <Link href="/sss">sıkça sorulan sorulara</Link> göz atabilir veya{" "}
                <Link href="/iletisim">teklif için iletişime geçebilirsiniz</Link>.
              </p>
              <Link className="btn btn-secondary" href="/hakkimizda">
                Hakkımızda
              </Link>
            </div>
          </section>

          <section className="section why-section" aria-labelledby="neden-biz">
            <h2 id="neden-biz" className="why-title">
              Neden <span>Pergole İçin Biz?</span>
            </h2>
            <div className="grid-3 why-grid">
              {whyUs.map((item, index) => (
                <article className="card why-card" key={item.title}>
                  <h3>
                    <span className="why-num">{index + 1}.</span> {item.title}
                  </h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </section>
        </div>

        <section
          className="home-cta-banner"
          style={{ backgroundImage: `url(${bannerPoster})` }}
        >
          <div className="home-cta-overlay" />
          <div className="home-cta-content">
            <h2>
              Siz Hayal Edin <span>Biz Gerçeğe Çevirelim</span>
            </h2>
            <p>
              Uygulama videolarımızı ve proje örneklerimizi inceleyin, hayalinizdeki dış mekânı
              birlikte planlayalım.
            </p>
            <a className="btn btn-hero" href="#videolar">
              Videoları İzle
            </a>
          </div>
        </section>

        <div className="container">
          <ProjectVideos />

          <section className="section">
            <ProjectGallery />
          </section>

          <Testimonials />
        </div>
      </main>
    </>
  );
}
