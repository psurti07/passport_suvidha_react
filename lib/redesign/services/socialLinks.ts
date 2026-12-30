export interface SocialLink {
  id: number;
  title: string;
  link: string;
  platform: string;
}

interface SocialLinksResponse {
  success: boolean;
  data: SocialLink[];
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "";

export async function getSocialLinks(): Promise<SocialLink[]> {
  const response = await fetch(`${API_BASE_URL}/social-links`, {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch social media links");
  }

  const result: SocialLinksResponse = await response.json();

  return result.success ? result.data : [];
}
