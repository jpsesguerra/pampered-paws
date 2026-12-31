// Mirrors the banner text on the Sanity "Homepage" document. Seeds it (see
// scripts/seed-home-banner.ts) and stands in for any field left empty.
export type HomeBanner = {
  eyebrowLeft: string;
  eyebrowRight: string;
  headingLine1: string;
  headingLine2: string;
  subtitle: string;
  /** Part of the subtitle that gets the yellow marker underline. */
  subtitleHighlight: string;
  intro: string;
};

export const HOME_BANNER: HomeBanner = {
  eyebrowLeft: "Show & Pet",
  eyebrowRight: "Since 1979",
  headingLine1: "Professional Grooming",
  headingLine2: "for Dogs & Cats",
  subtitle: "Where trust, safety, education, and craftsmanship come together.",
  subtitleHighlight: "trust, safety, education, and craftsmanship",
  intro:
    "Forty-seven years of expert grooming across the GTA — built around your pet’s coat, temperament and your standards. No compromises, no surprises, just clean, careful work by people who’ve done this for decades.",
};
