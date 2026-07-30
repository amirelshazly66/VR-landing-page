"use client";

import { useRef, useState } from "react";
import { exteriorVideos } from "@/content/videos";
import { trackEvent } from "@/lib/analytics";
import type { ExteriorVideoId } from "@/types/media";
import { VideoPlayer } from "./VideoPlayer";

export function VideoExperienceTabs() {
  const [activeId, setActiveId] =
    useState<ExteriorVideoId>("exterior-day");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  function selectVideo(index: number, shouldFocus = false) {
    const video = exteriorVideos[index];
    setActiveId(video.id);
    trackEvent(video.analyticsEvent);
    if (shouldFocus) {
      requestAnimationFrame(() => tabRefs.current[index]?.focus());
    }
  }

  function handleKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    let targetIndex: number | null = null;

    if (event.key === "ArrowLeft") {
      targetIndex = (index + 1) % exteriorVideos.length;
    } else if (event.key === "ArrowRight") {
      targetIndex =
        (index - 1 + exteriorVideos.length) % exteriorVideos.length;
    } else if (event.key === "Home") {
      targetIndex = 0;
    } else if (event.key === "End") {
      targetIndex = exteriorVideos.length - 1;
    }

    if (targetIndex !== null) {
      event.preventDefault();
      selectVideo(targetIndex, true);
    }
  }

  return (
    <div className="experience-tabs">
      <div
        className="tab-list"
        role="tablist"
        aria-label="اختر طريقة عرض المشروع الخارجي"
        aria-orientation="horizontal"
      >
        {exteriorVideos.map((video, index) => {
          const isActive = video.id === activeId;
          return (
            <button
              key={video.id}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              type="button"
              role="tab"
              id={`tab-${video.id}`}
              aria-selected={isActive}
              aria-controls={`panel-${video.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => selectVideo(index)}
              onKeyDown={(event) => handleKeyDown(event, index)}
            >
              <span aria-hidden="true">{["٠١", "٠٢", "٠٣"][index]}</span>
              {video.label}
            </button>
          );
        })}
      </div>

      {exteriorVideos.map((video) => {
        const isActive = video.id === activeId;
        const descriptionId = `description-${video.id}`;

        return (
          <div
            key={video.id}
            className="tab-panel"
            role="tabpanel"
            id={`panel-${video.id}`}
            aria-labelledby={`tab-${video.id}`}
            hidden={!isActive}
          >
            {isActive ? (
              <>
                <VideoPlayer
                  src={video.src}
                  poster={video.poster}
                  title={video.title}
                  descriptionId={descriptionId}
                  playEvent="exterior_video_play"
                />
                <div className="active-video-description" id={descriptionId}>
                  <span aria-hidden="true" />
                  <p>{video.description}</p>
                </div>
              </>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
