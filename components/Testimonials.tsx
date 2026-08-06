"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { TESTIMONIALS } from "@/lib/testimonials";

const GAP = 16;

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function getSlidesPerView() {
  if (typeof window === "undefined") return 3;
  if (window.innerWidth <= 700) return 1;
  if (window.innerWidth <= 980) return 2;
  return 3;
}

function Stars() {
  return (
    <div className="testimonial-stars" aria-label="5 üzerinden 5 yıldız">
      {Array.from({ length: 5 }).map((_, index) => (
        <svg key={index} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3l2.4 6.9H22l-5.6 4.2 2.1 6.9L12 16.8 5.5 21l2.1-6.9L2 9.9h7.6L12 3z" />
        </svg>
      ))}
    </div>
  );
}

export function Testimonials() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [slideWidth, setSlideWidth] = useState(0);
  const [maxIndex, setMaxIndex] = useState(0);

  const measure = useCallback(() => {
    if (!viewportRef.current) return;
    const slidesPerView = getSlidesPerView();
    const containerWidth = viewportRef.current.clientWidth;
    const width = (containerWidth - GAP * (slidesPerView - 1)) / slidesPerView;
    const nextMax = Math.max(0, TESTIMONIALS.length - slidesPerView);
    setSlideWidth(width);
    setMaxIndex(nextMax);
    setCurrentIndex((prev) => Math.min(prev, nextMax));
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => {
        const nextMax = Math.max(0, TESTIMONIALS.length - getSlidesPerView());
        return prev >= nextMax ? 0 : prev + 1;
      });
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  const goTo = (index: number) => {
    setCurrentIndex(Math.max(0, Math.min(index, maxIndex)));
  };

  return (
    <section className="section testimonials" id="yorumlar" aria-labelledby="yorumlar-baslik">
      <h2 id="yorumlar-baslik">Müşteri Yorumları</h2>
      <p className="testimonials-lead">Dekoratif Pergola müşterilerinden gelen geri bildirimler</p>

      <div className="testimonials-slider" ref={viewportRef}>
        <div
          className="testimonials-track"
          style={{
            transform: slideWidth
              ? `translateX(-${currentIndex * (slideWidth + GAP)}px)`
              : undefined,
          }}
        >
          {TESTIMONIALS.map((item) => (
            <article
              className="testimonial-item"
              key={item.name}
              style={slideWidth ? { width: `${slideWidth}px` } : undefined}
            >
              <div className="testimonial-avatar" aria-hidden="true">
                {initials(item.name)}
              </div>
              <p className="testimonial-text">{item.text}</p>
              <strong className="testimonial-name">{item.name}</strong>
              <Stars />
            </article>
          ))}
        </div>

        <button
          className="testimonials-btn prev"
          type="button"
          aria-label="Önceki yorum"
          onClick={() => goTo(currentIndex <= 0 ? maxIndex : currentIndex - 1)}
        >
          ‹
        </button>
        <button
          className="testimonials-btn next"
          type="button"
          aria-label="Sonraki yorum"
          onClick={() => goTo(currentIndex >= maxIndex ? 0 : currentIndex + 1)}
        >
          ›
        </button>
      </div>

      <div className="testimonials-dots" role="tablist" aria-label="Yorum sayfaları">
        {Array.from({ length: maxIndex + 1 }).map((_, index) => (
          <button
            key={index}
            type="button"
            className={`testimonials-dot${index === currentIndex ? " active" : ""}`}
            aria-label={`Yorum grubu ${index + 1}`}
            aria-current={index === currentIndex ? "true" : undefined}
            onClick={() => goTo(index)}
          />
        ))}
      </div>
    </section>
  );
}
