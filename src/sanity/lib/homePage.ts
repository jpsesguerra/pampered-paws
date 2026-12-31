import { client } from "./client";
import { homePageQuery } from "./queries";
import { urlFor } from "./image";
import { HOME_BANNER, type HomeBanner } from "@/lib/data/homeBanner";
import type { Image as SanityImage } from "sanity";

export type HeroPhoto = { src: string; alt: string };
export type HeroPhotos = { left: HeroPhoto; center: HeroPhoto; right: HeroPhoto };

type HeroImage = SanityImage & { alt?: string };

type HomePageDoc = Partial<HomeBanner> & {
  heroLeft?: HeroImage;
  heroCenter?: HeroImage;
  heroRight?: HeroImage;
};

// Shown for any slot an editor hasn't filled in yet.
const DEFAULT_HERO_PHOTOS: HeroPhotos = {
  left: {
    src: "https://res.cloudinary.com/du0witbcr/image/upload/v1783544610/C80F382A-DF83-4030-9402-3EF6F6213650_y1lbox.jpg",
    alt: "",
  },
  center: {
    src: "https://res.cloudinary.com/du0witbcr/image/upload/v1783908123/IMG_4300-fotor-20260712215837_otc6r7.png",
    alt: "",
  },
  right: {
    src: "https://res.cloudinary.com/du0witbcr/image/upload/v1783544685/pp-cat_upnhef.png",
    alt: "",
  },
};

// Crop server-side to each slot's aspect ratio (331/478 sides, 538/478 center)
// so the editor's hotspot decides what stays in frame.
function toHeroPhoto(image: HeroImage | undefined, width: number, height: number, fallback: HeroPhoto): HeroPhoto {
  if (!image?.asset) return fallback;
  return {
    src: urlFor(image).width(width).height(height).fit("crop").auto("format").url(),
    alt: image.alt ?? "",
  };
}

export async function getHomePage(): Promise<{ banner: HomeBanner; photos: HeroPhotos }> {
  const doc: HomePageDoc | null = await client.fetch(homePageQuery);
  return {
    banner: {
      eyebrowLeft: doc?.eyebrowLeft || HOME_BANNER.eyebrowLeft,
      eyebrowRight: doc?.eyebrowRight || HOME_BANNER.eyebrowRight,
      headingLine1: doc?.headingLine1 || HOME_BANNER.headingLine1,
      headingLine2: doc?.headingLine2 || HOME_BANNER.headingLine2,
      subtitle: doc?.subtitle || HOME_BANNER.subtitle,
      subtitleHighlight: doc?.subtitleHighlight || HOME_BANNER.subtitleHighlight,
      intro: doc?.intro || HOME_BANNER.intro,
    },
    photos: {
      left: toHeroPhoto(doc?.heroLeft, 828, 1194, DEFAULT_HERO_PHOTOS.left),
      center: toHeroPhoto(doc?.heroCenter, 1345, 1194, DEFAULT_HERO_PHOTOS.center),
      right: toHeroPhoto(doc?.heroRight, 828, 1194, DEFAULT_HERO_PHOTOS.right),
    },
  };
}
