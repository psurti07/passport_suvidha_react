"use client";

import { useEffect, useMemo, useState } from "react";
import type { VideoTestimonial } from "@/lib/redesign/types/testimonial";
import {
  checkAsset,
  type AssetStatus,
} from "@/lib/redesign/hooks/useAssetExists";
import { useCarousel } from "@/lib/redesign/hooks/useCarousel";
import { useAutoAdvance } from "@/lib/redesign/hooks/useAutoAdvance";
import {
  AutoplayProgress,
  AutoplayToggle,
} from "@/components/redesign/common/AutoplayToggle";
import {
  CarouselArrows,
  CarouselDots,
} from "@/components/redesign/common/CarouselControls";
import { VideoCard } from "./VideoCard";
import { VideoModal } from "./VideoModal";

function useVideoStatuses(videos: VideoTestimonial[]): AssetStatus[] {
  const [statuses, setStatuses] = useState<AssetStatus[]>([]);

  useEffect(() => {
    let active = true;

    if (videos.length === 0) {
      setStatuses([]);
      return () => {
        active = false;
      };
    }

    setStatuses(videos.map(() => "checking"));

    Promise.all(videos.map((v) => checkAsset(v.videoUrl, "video/"))).then(
      (results) => {
        if (active) {
          setStatuses(results.map((ok) => (ok ? "available" : "missing")));
        }
      },
    );

    return () => {
      active = false;
    };
  }, [videos]);

  return statuses;
}

interface VideoCarouselProps {
  videos?: VideoTestimonial[];
  onDark?: boolean;
  layout?: "carousel" | "grid";
}

const AUTOPLAY_MS = 3800;

const DESKTOP_BASIS = {
  4: "lg:basis-[calc((100%-3rem)/4)]",
  5: "lg:basis-[calc((100%-4rem)/5)]",
} as const;

const GRID_COLS = {
  4: "grid-cols-2 sm:grid-cols-4",
  5: "grid-cols-3 lg:grid-cols-5 xl:grid-cols-6",
} as const;

export function VideoCarousel({
  videos = [],
  onDark = true,
  layout = "carousel",
}: VideoCarouselProps) {
  const safeVideos = videos ?? [];

  const c = useCarousel<HTMLUListElement>();
  const statuses = useVideoStatuses(safeVideos);

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const playable = useMemo(
    () => statuses.flatMap((s, i) => (s === "available" ? [i] : [])),
    [statuses],
  );

  const auto = useAutoAdvance(c, {
    intervalMs: AUTOPLAY_MS,
    paused: openIndex !== null,
    enabled: layout === "carousel" && safeVideos.length > 0,
  });

  const perRow = safeVideos.length === 4 ? 4 : 5;

  if (safeVideos.length === 0) {
    return (
      <p className="py-8 text-center text-white/70">
        No video testimonials available yet.
      </p>
    );
  }

  if (layout === "grid") {
    return (
      <div>
        <ul
          className={`grid gap-2 sm:gap-4 ${GRID_COLS[perRow]}`}
          aria-label="Customer video stories"
        >
          {safeVideos.map((v, i) => (
            <li key={v.id}>
              <VideoCard
                video={v}
                index={i}
                status={statuses[i] ?? "checking"}
                onPlay={() => setOpenIndex(i)}
              />
            </li>
          ))}
        </ul>

        <VideoModal
          videos={safeVideos}
          index={openIndex}
          playable={playable}
          onChange={setOpenIndex}
        />
      </div>
    );
  }

  return (
    <div {...auto.bind}>
      <ul
        ref={c.trackRef}
        className="snap-track -mx-4 gap-2 px-4 pb-3 pt-2 sm:-mx-6 sm:gap-3 sm:px-6 lg:mx-0 lg:gap-4 lg:px-0"
        aria-label="Customer video stories"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            c.next();
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            c.prev();
          }
        }}
      >
        {safeVideos.map((v, i) => (
          <li
            key={v.id}
            className={`min-w-0 shrink-0 basis-[calc((100%-1rem)/3)] snap-start sm:basis-[calc((100%-1.5rem)/3)] ${DESKTOP_BASIS[perRow]}`}
          >
            <VideoCard
              video={v}
              index={i}
              status={statuses[i] ?? "checking"}
              onPlay={() => setOpenIndex(i)}
            />
          </li>
        ))}
      </ul>

      {auto.active && c.pages > 1 && (
        <div className="mt-1">
          <AutoplayProgress
            slideKey={c.active}
            durationMs={AUTOPLAY_MS}
            running={auto.running}
            onDark={onDark}
          />
        </div>
      )}

      <div
        className={`mt-4 flex items-center justify-between gap-4 ${
          c.pages > 1 ? "" : "hidden"
        }`}
      >
        <CarouselDots
          pages={c.pages}
          active={c.active}
          onSelect={c.scrollToIndex}
          label="video"
          onDark={onDark}
          className="justify-start"
        />

        <div className="ml-auto flex shrink-0 items-center gap-2">
          {!auto.reducedMotion && (
            <AutoplayToggle
              paused={auto.userPaused}
              onToggle={auto.toggle}
              label="video"
              onDark={onDark}
            />
          )}

          <CarouselArrows
            label="video"
            canPrev={c.canPrev}
            canNext={c.canNext}
            onPrev={c.prev}
            onNext={c.next}
            onDark={onDark}
          />
        </div>
      </div>

      <VideoModal
        videos={safeVideos}
        index={openIndex}
        playable={playable}
        onChange={setOpenIndex}
      />
    </div>
  );
}
