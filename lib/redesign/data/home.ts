/**
 * Homepage photography slots — STOCK / LICENSED IMAGES ONLY.
 * Client customer photos are used exclusively in the testimonials section.
 *
 * Drop optimised files into /public/assets/home/ with these names and they
 * replace the branded placeholders automatically. See public/assets/home/README.md
 * for the source and licence of each image.
 */
export interface HomeImage {
  src: string;
  alt: string;
  /** CSS object-position for the crop */
  position?: string;
}

/**
 * Responsive hero photographs approved by the client (Nov 2026): an Indian family with their
 * passports at an airport. Desktop (landscape) and mobile (portrait) are separate files, used
 * exactly as supplied — do not crop one into the other. Width/height are the real pixel sizes.
 */
export const heroImages = {
  desktop: { src: '/assets/home/passport-hero-desktop.webp', width: 1867, height: 842 },
  mobile: { src: '/assets/home/passport-hero-mobile.webp', width: 941, height: 1672 },
} as const;

/**
 * Contact section image (replaces the map, client revision Nov 2026). Waiting for the
 * client's image: set it here, e.g. { src: '/assets/home/contact.webp', alt: '…' }.
 * While it is null the section shows a branded panel, never a stand-in office photo.
 */
export const contactImage: HomeImage | null = null;

export const homeImages: Record<'assistance', HomeImage> = {
  assistance: {
    src: '/assets/home/passport-document-assistance.webp',
    alt: 'An applicant at a desk in India filling in application documents',
    position: 'center 30%',
  },
};
