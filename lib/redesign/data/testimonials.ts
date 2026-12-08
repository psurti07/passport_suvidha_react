import type { Testimonial } from "@/lib/redesign/types/testimonial";

const API_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "https://api.passportsuvidha.com/api";

interface ImageTestimonialApiResponse {
  success: boolean;
  data: Array<{
    id: string | number;
    fullName: string;
    service: string;
    pages: number | null;
    city: string;
    state: string;
    imageUrl: string | null;
    imagePosition?: string;
    quote?: string | null;
  }>;
}

export async function getImageTestimonials(): Promise<Testimonial[]> {
  try {
    const response = await fetch(`${API_URL}/testimonials/images`, {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch image testimonials: ${response.status}`);
    }

    const result: ImageTestimonialApiResponse = await response.json();

    if (!result.success || !Array.isArray(result.data)) {
      return [];
    }

    return result.data.map((item) => ({
      id: String(item.id),
      fullName: item.fullName,
      service: item.service as Testimonial["service"],
      pages: item.pages as Testimonial["pages"],
      city: item.city,
      state: item.state,
      imageUrl: item.imageUrl ?? undefined,
      imagePosition: item.imagePosition ?? "center 35%",
      quote: item.quote ?? undefined,
    }));
  } catch (error) {
    console.error("Error fetching image testimonials:", error);
    return [];
  }
}
