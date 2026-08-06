"use client";

import { useRef, useState } from "react";
import { PROJECT_VIDEOS } from "@/lib/videos";

export function ProjectVideos() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  const playVideo = async (id: string) => {
    Object.entries(videoRefs.current).forEach(([key, el]) => {
      if (key !== id && el && !el.paused) {
        el.pause();
      }
    });
    setActiveId(id);
    const video = videoRefs.current[id];
    if (!video) return;
    try {
      video.muted = false;
      await video.play();
    } catch {
      video.muted = true;
      await video.play().catch(() => undefined);
    }
  };

  return (
    <section className="section video-section" id="videolar" aria-labelledby="videolar-baslik">
      <h2 id="videolar-baslik">Pergole Proje Videoları</h2>
      <p className="video-lead">
        Instagram hesabımızdaki gerçek uygulama videolarından seçmeler. İzlemek için videoya
        tıklayın.
      </p>
      <div className="video-grid">
        {PROJECT_VIDEOS.map((video) => {
          const isActive = activeId === video.id;
          return (
            <article className="video-card" key={video.id}>
              <div className="video-frame">
                <video
                  ref={(el) => {
                    videoRefs.current[video.id] = el;
                  }}
                  src={video.src}
                  poster={video.poster}
                  preload="none"
                  playsInline
                  controls={isActive}
                  loop
                  onEnded={() => setActiveId(null)}
                  onPause={() => {
                    if (activeId === video.id) setActiveId(null);
                  }}
                  aria-label={video.title}
                />
                {!isActive && (
                  <button
                    type="button"
                    className="video-play"
                    onClick={() => playVideo(video.id)}
                    aria-label={`${video.title} oynat`}
                  >
                    <span aria-hidden="true">▶</span>
                  </button>
                )}
              </div>
              <div className="video-meta">
                <strong>{video.title}</strong>
                <a href={video.instagram} target="_blank" rel="noopener noreferrer">
                  Instagram’da gör
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
