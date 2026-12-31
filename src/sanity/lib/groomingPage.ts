import { client } from "./client";
import { groomingPageQuery } from "./queries";
import { urlFor } from "./image";
import {
  GROOMING_SERVICES_SECTION,
  type GroomingService,
  type GroomingServicesSection,
} from "@/lib/data/groomingServices";
import type { Image as SanityImage } from "sanity";

type ServiceCardDoc = {
  _key: string;
  image?: SanityImage & { alt?: string };
  eyebrow?: string;
  title?: string;
  description?: string;
  includesHeading?: string;
  includes?: string[];
  bestFor?: string;
};

type GroomingPageDoc = {
  servicesHeading?: string;
  servicesIntro?: string;
  services?: ServiceCardDoc[];
};

// The card's shape changes with screen size, so the browser does the final crop:
// convert the hotspot (relative to the full image) to a position in the cropped one.
function toObjectPosition({ hotspot, crop }: SanityImage): string | undefined {
  if (!hotspot) return undefined;
  const { left = 0, right = 0, top = 0, bottom = 0 } = crop ?? {};
  const toPercent = (point: number, start: number, end: number) =>
    Math.round(Math.min(1, Math.max(0, (point - start) / (1 - start - end))) * 100);
  return `${toPercent(hotspot.x, left, right)}% ${toPercent(hotspot.y, top, bottom)}%`;
}

function mapService(doc: ServiceCardDoc): GroomingService {
  return {
    id: doc._key,
    image: doc.image?.asset ? urlFor(doc.image).width(1400).fit("max").auto("format").url() : "",
    imageAlt: doc.image?.alt ?? "",
    imagePosition: doc.image ? toObjectPosition(doc.image) : undefined,
    eyebrow: doc.eyebrow ?? "",
    title: doc.title ?? "",
    description: doc.description ?? "",
    includesHeading: doc.includesHeading ?? "",
    includes: doc.includes ?? [],
    bestFor: doc.bestFor ?? "",
  };
}

export async function getGroomingServicesSection(): Promise<GroomingServicesSection> {
  const doc: GroomingPageDoc | null = await client.fetch(groomingPageQuery);
  if (!doc?.services?.length) return GROOMING_SERVICES_SECTION;
  return {
    heading: doc.servicesHeading ?? GROOMING_SERVICES_SECTION.heading,
    intro: doc.servicesIntro ?? GROOMING_SERVICES_SECTION.intro,
    services: doc.services.map(mapService),
  };
}
