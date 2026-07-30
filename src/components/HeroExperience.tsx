"use client";

import { useEffect, useRef, useState } from "react";
import { siteContent } from "@/content/siteContent";
import { heroVideo } from "@/content/videos";
import { trackEvent } from "@/lib/analytics";

type ConnectionWithDataSaving = {
  saveData?: boolean;
};

type NavigatorWithConnection = Navigator & {
  connection?: ConnectionWithDataSaving;
  mozConnection?: ConnectionWithDataSaving;
  webkitConnection?: ConnectionWithDataSaving;
};

export function HeroExperience() {
  const [showVideo, setShowVideo] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const navigatorWithConnection = navigator as NavigatorWithConnection;
    const connection =
      navigatorWithConnection.connection ??
      navigatorWithConnection.mozConnection ??
      navigatorWithConnection.webkitConnection;

    const updatePreference = () => {
      setShowVideo(!reducedMotion.matches && !connection?.saveData);
    };

    updatePreference();
    reducedMotion.addEventListener("change", updatePreference);
    return () => reducedMotion.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (!showVideo || !sectionRef.current || !videoRef.current) return;

    const video = videoRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          video.pause();
          return;
        }

        void video.play().catch(() => undefined);
      },
      { threshold: 0.15 },
    );

    observer.observe(sectionRef.current);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [showVideo]);

  return (
    <section
      className="hero-section"
      id="top"
      ref={sectionRef}
      aria-labelledby="hero-heading"
    >
      <div
        className="hero-media"
        style={{ backgroundImage: `url(${heroVideo.poster})` }}
        aria-hidden="true"
      >
        {showVideo ? (
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={heroVideo.poster}
          >
            <source src={heroVideo.src} type="video/mp4" />
          </video>
        ) : null}
      </div>
      <div className="hero-overlay" aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />

      <div className="page-shell hero-content">
        <p className="eyebrow eyebrow-on-dark">{siteContent.hero.label}</p>
        <h1 id="hero-heading">{siteContent.hero.heading}</h1>
        <p className="hero-description">{siteContent.hero.description}</p>
        <div className="hero-actions">
          <a
            className="button button-primary"
            href="#exterior-experience"
            onClick={() => trackEvent("hero_view_experience")}
          >
            {siteContent.hero.primaryButton}
            <span className="button-arrow" aria-hidden="true">
              ←
            </span>
          </a>
          <a className="button button-secondary-on-dark" href="#contact">
            {siteContent.hero.secondaryButton}
          </a>
        </div>
        <p className="proof-line">
          <span aria-hidden="true" />
          {siteContent.hero.proof}
        </p>
      </div>
      <a
        className="hero-scroll"
        href="#comparison"
        aria-label="الانتقال إلى القسم التالي"
      >
        <span aria-hidden="true">↓</span>
      </a>
    </section>
  );
}
