// Mirrors the Sanity "Grooming Page" document. Seeds it (see
// scripts/seed-grooming-page.ts) and stands in if the document is missing.
export type GroomingService = {
  id: string;
  image: string;
  imageAlt: string;
  /** CSS object-position, from the editor's hotspot. */
  imagePosition?: string;
  eyebrow: string;
  title: string;
  description: string;
  includesHeading: string;
  includes: string[];
  bestFor: string;
};

export type GroomingServicesSection = {
  heading: string;
  intro: string;
  services: GroomingService[];
};

export const GROOMING_SERVICES_SECTION: GroomingServicesSection = {
  heading: "Two ways to keep your pet looking and feeling their best",
  intro:
    "Most pets fit into one of two services. Not sure which is right? Tell us about your pet and we’ll recommend the right fit — no guesswork.",
  services: [
    {
      id: "regular-groom",
      image:
        "https://res.cloudinary.com/du0witbcr/image/upload/v1783908124/_MG_0101_1_poodlemanicure18_1_-fotor-20260712215910_cezifq.png",
      imageAlt: "Groomer scissoring a poodle’s face",
      eyebrow: "The full, all-inclusive service",
      title: "Regular Groom",
      description:
        "A complete head-to-tail groom for pets seen every 3–6 weeks. Your stylist bathes, brushes, clips, scissors and styles your pet to their breed standard or the custom look you choose.",
      includesHeading: "Every Regular Groom includes:",
      includes: [
        "Bath with a cream rinse matched to your pet's skin and coat",
        "Full clipping, scissoring and styling",
        "Texture-enhancing blow-dry",
        "Nail clipping and grinding",
        "Ear cleaning, before and after the bath",
        "Teeth brushing (bring your pet's own brush and paste)",
        "Additional Add-Ons Available",
      ],
      bestFor: "Pets due for a haircut, breed styling, or a fresh new look.",
    },
    {
      id: "bath",
      image:
        "https://res.cloudinary.com/du0witbcr/image/upload/v1783908125/_MG_0032_1_poodlewash03-fotor-20260712215930_t1qbml.png",
      imageAlt: "Groomer washing a poodle in the bath",
      eyebrow: "Clean, fresh, and fluffy — between grooms",
      title: "Bath",
      description:
        "A thorough freshen-up for pets on a regular 3–6 week schedule who don't need a haircut right now. Bathing, brushing and tidying — without body, face or leg trimming.",
      includesHeading: "Every Bath includes:",
      includes: [
        "Bath with a cream rinse matched to your pet's needs",
        "Wet and dry brushing",
        "Sanitary and paw-pad tidying (where applicable)",
        "Texture-enhancing blow-dry",
        "Nail clipping and grinding",
        "Ear cleaning, before and after the bath",
        "Teeth brushing (bring your pet's own brush and paste)",
      ],
      bestFor: "Staying clean and tidy between full grooms.",
    },
  ],
};
