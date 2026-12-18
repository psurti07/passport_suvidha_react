import type { VideoTestimonial } from "@/lib/redesign/types/testimonial";
const API_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "https://api.passportsuvidha.com/api";

interface VideoTestimonialsResponse {
  success: boolean;
  data: {
    id: string;
    customerName: string;
    service: string;
    videoUrl: string;
    thumbnailUrl: string | null;
  }[];
}

export const fetchVideoTestimonials = async (): Promise<VideoTestimonial[]> => {
  try {
    const response = await fetch(`${API_URL}/testimonials/videos`, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch videos: ${response.status}`);
    }

    const result: VideoTestimonialsResponse = await response.json();

    if (!result.success || !Array.isArray(result.data)) {
      return [];
    }

    return result.data.map((video) => ({
      id: video.id,
      customerName: video.customerName,
      service: video.service,
      videoUrl: video.videoUrl,
      thumbnailUrl: video.thumbnailUrl ?? "",
    }));
  } catch (error) {
    console.error("Error fetching video testimonials:", error);
    return [];
  }
};
