"use client";

import { useEffect, useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics";
import type { AnalyticsEvent } from "@/types/media";

interface VideoPlayerProps {
  src: string;
  poster: string;
  title: string;
  descriptionId: string;
  playEvent: Extract<
    AnalyticsEvent,
    "exterior_video_play" | "interior_video_play"
  >;
  className?: string;
}

export function VideoPlayer({
  src,
  poster,
  title,
  descriptionId,
  playEvent,
  className = "",
}: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.25 && !video.paused) {
          video.pause();
        }
      },
      { threshold: [0, 0.25, 0.6] },
    );

    observer.observe(container);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [src]);

  async function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      try {
        await video.play();
        trackEvent(playEvent);
      } catch {
        setIsPlaying(false);
      }
    } else {
      video.pause();
    }
  }

  return (
    <div className={`video-player ${className}`} ref={containerRef}>
      <video
        key={src}
        ref={videoRef}
        playsInline
        preload="none"
        poster={poster}
        aria-label={title}
        aria-describedby={descriptionId}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
      >
        <source src={src} type="video/mp4" />
        متصفحك لا يدعم تشغيل الفيديو.
      </video>
      <div className="video-shade" aria-hidden="true" />
      <div className="video-title" aria-hidden="true">
        <span>تجربة AURA</span>
        <strong>{title}</strong>
      </div>
      <button
        type="button"
        className="video-control"
        onClick={togglePlayback}
        aria-label={isPlaying ? `إيقاف ${title} مؤقتًا` : `تشغيل ${title}`}
      >
        <span
          className={`control-symbol ${isPlaying ? "is-pause" : "is-play"}`}
          aria-hidden="true"
        >
          <i />
          {isPlaying ? <i /> : null}
        </span>
        <span>{isPlaying ? "إيقاف مؤقت" : "تشغيل الفيديو"}</span>
      </button>
    </div>
  );
}
