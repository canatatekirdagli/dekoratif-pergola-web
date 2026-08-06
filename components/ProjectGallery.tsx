"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { GALLERY_IMAGES } from "@/lib/site";

const GAP = 16;

export function ProjectGallery() {
  const mainRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [slideWidth, setSlideWidth] = useState(0);

  const getSlidesPerView = useCallback(() => {
    return window.innerWidth <= 700 ? 1 : 2;
  }, []);

  const getMaxIndex = useCallback(() => {
    return Math.max(0, GALLERY_IMAGES.length - getSlidesPerView());
  }, [getSlidesPerView]);

  const measure = useCallback(() => {
    if (!mainRef.current) return 0;
    const slidesPerView = getSlidesPerView();
    const containerWidth = mainRef.current.clientWidth - 8;
    const width = (containerWidth - GAP * (slidesPerView - 1)) / slidesPerView;
    setSlideWidth(width);
    return width;
  }, [getSlidesPerView]);

  const goToSlide = useCallback(
    (index: number) => {
      const maxIndex = getMaxIndex();
      const next = Math.max(0, Math.min(index, maxIndex));
      setCurrentIndex(next);
      measure();
    },
    [getMaxIndex, measure]
  );

  useEffect(() => {
    measure();
    const onResize = () => goToSlide(currentIndex);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [currentIndex, goToSlide, measure]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => {
        const maxIndex = Math.max(0, GALLERY_IMAGES.length - (window.innerWidth <= 700 ? 1 : 2));
        return prev >= maxIndex ? 0 : prev + 1;
      });
      measure();
    }, 4500);
    return () => window.clearInterval(timer);
  }, [measure]);

  const nextSlide = () => {
    goToSlide(currentIndex >= getMaxIndex() ? 0 : currentIndex + 1);
  };

  const prevSlide = () => {
    goToSlide(currentIndex <= 0 ? getMaxIndex() : currentIndex - 1);
  };

  return (
    <div className="gallery-section" id="gorseller">
      <div className="gallery-heading">
        <h2>Pergole Uygulama Galerisi</h2>
      </div>
      <p className="gallery-subtitle">Dekoratif Pergola proje örnekleri</p>

      <div className="gallery-main" aria-label="Pergole proje galerisi" ref={mainRef}>
        <div
          className="gallery-track"
          style={{
            transform: `translateX(-${currentIndex * (slideWidth + GAP)}px)`,
          }}
        >
          {GALLERY_IMAGES.map((image, index) => (
            <div
              className="gallery-slide"
              key={image.src}
              style={slideWidth ? { width: `${slideWidth}px` } : undefined}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image.src}
                width={345}
                height={460}
                alt={image.alt}
                loading={index === 0 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : "auto"}
              />
            </div>
          ))}
        </div>
        <button className="gallery-btn prev" aria-label="Önceki görsel" type="button" onClick={prevSlide}>
          ‹
        </button>
        <button className="gallery-btn next" aria-label="Sonraki görsel" type="button" onClick={nextSlide}>
          ›
        </button>
      </div>

      <div className="gallery-thumbs" aria-label="Galeri küçük görselleri">
        {GALLERY_IMAGES.map((image, index) => (
          <button
            key={`thumb-${image.src}`}
            className={`gallery-thumb${index === currentIndex ? " active" : ""}`}
            type="button"
            onClick={() => goToSlide(index)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image.src} alt="" loading="lazy" width={72} height={96} />
          </button>
        ))}
      </div>
    </div>
  );
}
