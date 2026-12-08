"use client";

import { useEffect, useState } from "react";
import { getVideoTestimonials } from "@/lib/redesign/data/videoTestimonials";
import { Section, SectionHeading } from "@/components/redesign/common/Section";
import { Reveal } from "@/components/redesign/common/Reveal";
import { Guilloche } from "@/components/redesign/common/Guilloche";
import { VideoCarousel } from "@/components/redesign/testimonials/VideoCarousel";
import { HOME_SECTIONS } from "@/lib/redesign/config/preview";
import type { VideoTestimonial } from "@/lib/redesign/types/testimonial";

export function VideoReviews() {
  const [videos, setVideos] = useState<VideoTestimonial[]>([]);

  useEffect(() => {
    let active = true;

    async function loadVideos() {
      try {
        const data = await getVideoTestimonials();

        if (active) {
          setVideos(data);
        }
      } catch (error) {
        console.error("Error loading video testimonials:", error);
      }
    }

    loadVideos();

    return () => {
      active = false;
    };
  }, []);

  return (
    <Section
      id={HOME_SECTIONS.videos}
      tone="brand"
      labelledBy="videos-title"
      className="overflow-hidden"
      compact
    >
      <Guilloche
        size={900}
        className="pointer-events-none absolute -left-80 -top-80 text-white/[0.035]"
        strokeWidth={0.8}
      />

      <div className="container-wide relative">
        <SectionHeading
          id="videos-title"
          eyebrow="Video stories"
          title="Stories From Our Customers"
          description="Real experiences shared by people who chose Passport Suvidha."
          onDark
        />

        <Reveal>
          <VideoCarousel videos={videos} />
        </Reveal>
      </div>
    </Section>
  );
}
