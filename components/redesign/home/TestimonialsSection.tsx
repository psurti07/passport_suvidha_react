"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react-redesign";

import type { Testimonial } from "@/lib/redesign/types/testimonial";
import { getImageTestimonials } from "@/lib/redesign/data/testimonials";

import { Section, SectionHeading } from "@/components/redesign/common/Section";
import { Reveal } from "@/components/redesign/common/Reveal";
import { Button } from "@/components/redesign/common/Button";
import { TestimonialCarousel } from "@/components/redesign/testimonials/TestimonialCarousel";

import {
  HOME_SECTIONS,
  HOMEPAGE_PREVIEW_MODE,
} from "@/lib/redesign/config/preview";

/**
 * Also used on the Apply page with showAllLink={false}.
 */
export function TestimonialsSection({
  showAllLink = true,
}: {
  showAllLink?: boolean;
}) {
  const [items, setItems] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadTestimonials() {
      try {
        const data = await getImageTestimonials();

        if (active) {
          setItems(data ?? []);
        }
      } catch (error) {
        console.error("Failed to load homepage testimonials:", error);
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadTestimonials();

    return () => {
      active = false;
    };
  }, []);

  return (
    <Section
      id={HOME_SECTIONS.customers}
      tone="warm"
      labelledBy="customers-title"
      className="overflow-hidden"
    >
      <div className="container-wide">
        <SectionHeading
          id="customers-title"
          eyebrow="Customer stories"
          title="Applicants across India have trusted us with their passports."
          description="Real experiences from customers who chose Passport Suvidha for guidance and assistance throughout their passport consultation journey."
          action={
            showAllLink &&
            !HOMEPAGE_PREVIEW_MODE && (
              <Button
                to="/testimonials"
                variant="outline"
                iconRight={<ArrowRight className="h-4 w-4" />}
              >
                All stories
              </Button>
            )
          }
        />

        <Reveal>
          {loading ? (
            <p className="py-8 text-center">Loading customer stories...</p>
          ) : items.length > 0 ? (
            <TestimonialCarousel items={items} />
          ) : (
            <p className="py-8 text-center">
              No customer testimonials available yet.
            </p>
          )}
        </Reveal>
      </div>
    </Section>
  );
}
