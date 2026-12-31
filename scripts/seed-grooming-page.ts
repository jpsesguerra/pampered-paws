/**
 * One-time seed: creates the "Grooming Page" document from the copy and photos
 * in src/lib/data/groomingServices.ts. Safe to re-run — it stops if the
 * document (or a draft of it) already exists, so editors' changes are never overwritten.
 *
 * Run with: npx tsx scripts/seed-grooming-page.ts
 */
import { config as loadEnv } from "dotenv";
import path from "node:path";
loadEnv({ path: path.join(process.cwd(), ".env.local") });

import { createClient } from "@sanity/client";
import { GROOMING_SERVICES_SECTION } from "../src/lib/data/groomingServices";

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "3anexqtt",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production",
  apiVersion: "2024-01-01",
  token: process.env.SANITY_API_WRITE_TOKEN,
  useCdn: false,
});

async function main() {
  const existing = await client.fetch(`count(*[_id in ["groomingPage", "drafts.groomingPage"]])`);
  if (existing > 0) {
    console.log("Grooming Page already exists — nothing changed.");
    return;
  }

  const { heading, intro, services } = GROOMING_SERVICES_SECTION;
  const cards = await Promise.all(
    services.map(async ({ id, image, imageAlt, ...text }) => {
      const response = await fetch(image);
      if (!response.ok) throw new Error(`Could not download ${image}: ${response.status}`);
      const asset = await client.assets.upload("image", Buffer.from(await response.arrayBuffer()), {
        filename: `grooming-${id}.png`,
      });
      return {
        _type: "groomingServiceCard",
        _key: id,
        image: { _type: "image", asset: { _type: "reference", _ref: asset._id }, alt: imageAlt },
        ...text,
      };
    })
  );

  await client.createIfNotExists({
    _id: "groomingPage",
    _type: "groomingPage",
    servicesHeading: heading,
    servicesIntro: intro,
    services: cards,
  });
  console.log(`Created Grooming Page with ${cards.length} service cards.`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
