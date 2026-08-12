"use client";

import { buildTelHref, PHONE_PRIMARY_E164 } from "@/lib/site";
import { PROJECT_VIDEOS } from "@/lib/videos";

type HeroVideoProps = {
  brand: string;
  title: string;
  description: string;
};

export function HeroVideo({ brand, title, description }: HeroVideoProps) {
  const featured = PROJECT_VIDEOS[0];

  return (
    <section className="home-hero home-hero-video" aria-label="Pergole sistemleri tanıtım">
      <video
        className="home-hero-media"
        src={featured.src}
        poster={featured.poster}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />
      <div className="home-hero-overlay" aria-hidden="true" />
      <div className="home-hero-content">
        <p className="home-hero-brand">{brand}</p>
        <h1>{title}</h1>
        <p>{description}</p>
        <div className="home-hero-actions">
          <a className="btn btn-hero" href={buildTelHref(PHONE_PRIMARY_E164)}>
            Hemen Ara
          </a>
          <a className="btn btn-hero-outline" href="#videolar">
            Videolar
          </a>
          <a className="btn btn-hero-outline" href="#gorseller">
            Galeri
          </a>
        </div>
      </div>
    </section>
  );
}
