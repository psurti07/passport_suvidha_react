import { HomePage } from "@/components/redesign/pages/HomePage";
import { JsonLd, faqPageJsonLd, pageMetadata } from "@/lib/redesign/seo";
import { site } from "@/lib/redesign/data/site";
import { homeFaqs } from "@/lib/redesign/data/faqs";

export const metadata = pageMetadata({
  title: "Passport Suvidha — Passport Application Assistance in India",
  description:
    "Guidance and assistance for Normal, Tatkal and Reissue passport applications across India. Private consultancy — government fees are paid separately on the official portal.",
  path: "/",
});

interface SocialLink {
  id: number;
  title: string;
  link: string;
  platform: string;
}

interface SocialLinksResponse {
  success: boolean;
  data: SocialLink[];
}

async function getSocialLinks(): Promise<string[]> {
  try {
    const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || "";

    const response = await fetch(
      `${apiBaseUrl.replace(/\/$/, "")}/social-links`,
      {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
        next: {
          revalidate: 3600,
        },
      },
    );

    if (!response.ok) {
      return [];
    }

    const result: SocialLinksResponse = await response.json();

    if (!result.success || !Array.isArray(result.data)) {
      return [];
    }

    return result.data
      .map((social) => social.link)
      .filter((link) => {
        try {
          const url = new URL(link);
          return url.protocol === "https:" || url.protocol === "http:";
        } catch {
          return false;
        }
      });
  } catch (error) {
    console.error("Failed to fetch social links for JSON-LD:", error);
    return [];
  }
}

export default async function Page() {
  const socialLinks = await getSocialLinks();

  const organisation = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    logo: `${site.url}/assets/brand/logo-on-white.jpg`,
    telephone: site.phone.display,
    email: site.email.display,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.lines.slice(0, 2).join(", "),
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: "IN",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "10:00",
      closes: "17:00",
    },
    sameAs: socialLinks,
  };

  return (
    <>
      <JsonLd data={[organisation, faqPageJsonLd(homeFaqs)]} />
      <HomePage />
    </>
  );
}
