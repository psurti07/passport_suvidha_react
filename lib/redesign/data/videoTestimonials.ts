import type { VideoTestimonial } from "@/lib/redesign/types/testimonial";

const API_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "https://api.passportsuvidha.com/api";

interface VideoTestimonialApiResponse {
  success: boolean;
  data: {
    id: string;
    customerName: string;
    service: string;
    videoUrl: string;
    thumbnailUrl?: string | null;
  }[];
}

export async function getVideoTestimonials(): Promise<VideoTestimonial[]> {
  try {
    const response = await fetch(`${API_URL}/testimonials/videos`, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`Video API error: ${response.status}`);
    }

    const result: VideoTestimonialApiResponse = await response.json();

    if (!result.success || !Array.isArray(result.data)) {
      return [];
    }

    return result.data.map((item) => ({
      id: String(item.id),
      customerName: item.customerName || "Customer story",
      service: item.service || "",
      videoUrl: item.videoUrl,
      thumbnailUrl: item.thumbnailUrl || "",
    }));
  } catch (error) {
    console.error("Failed to load video testimonials:", error);
    return [];
  }
}
