/**
 * One-time seed: fills the banner text fields on the "Homepage" document from
 * src/lib/data/homeBanner.ts. Safe to re-run — it only fills fields that are
 * missing, so editors' changes and the hero photos are never overwritten.
 *
 * Run with: npx tsx scripts/seed-home-banner.ts
 */
import { config as loadEnv } from "dotenv";
import path from "node:path";
loadEnv({ path: path.join(process.cwd(), ".env.local") });

import { createClient } from "@sanity/client";
import { HOME_BANNER } from "../src/lib/data/homeBanner";

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "3anexqtt",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production",
  apiVersion: "2024-01-01",
  token: process.env.SANITY_API_WRITE_TOKEN,
  useCdn: false,
});

async function main() {
  const ids: string[] = await client.fetch(`*[_id in ["homePage", "drafts.homePage"]]._id`);
  const transaction = client.transaction();
  if (!ids.includes("homePage")) transaction.createIfNotExists({ _id: "homePage", _type: "homePage" });
  // An open draft needs the text too, or publishing it would blank the banner.
  for (const id of ids.includes("homePage") ? ids : ["homePage", ...ids]) {
    transaction.patch(id, (patch) => patch.setIfMissing(HOME_BANNER));
  }
  await transaction.commit();
  console.log("Homepage banner text filled in.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
