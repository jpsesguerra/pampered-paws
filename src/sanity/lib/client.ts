import { createClient } from "@sanity/client";

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "3anexqtt";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";
export const apiVersion = "2024-01-01";

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
  // Only ever serve published content to the live site — without this,
  // an unpublished Studio draft (e.g. someone editing a doc without hitting
  // Publish) leaks into the public site's queries alongside the live one.
  perspective: "published",
});
