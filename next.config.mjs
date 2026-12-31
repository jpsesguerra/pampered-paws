/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // Legacy Webflow URLs still indexed by Google — 301 them to their
      // closest equivalent on the new site. Add more here as they turn up.
      { source: "/contact-us", destination: "/locations", permanent: true },
      { source: "/schooling/find-a-location", destination: "/locations", permanent: true },
      { source: "/news-and-events", destination: "/blog", permanent: true },
      { source: "/franchising", destination: "/franchise", permanent: true },
      // Content is edited in the hosted Studio, not on this site.
      { source: "/studio/:path*", destination: "https://pampered-paws.sanity.studio", permanent: false },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 768, 1024, 1280, 1440, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      // TODO: remove once all Figma-hosted images are migrated to Cloudinary/Sanity
      { protocol: "https", hostname: "*.figma.com" },
      // TODO: migrate Blog/Resources CSV image URLs to Cloudinary or Sanity in Phase 3
      { protocol: "https", hostname: "cdn.prod.website-files.com" },
      { protocol: "https", hostname: "cdn.sanity.io" },
      { protocol: "https", hostname: "res.cloudinary.com" },
    ],
  },
};

export default nextConfig;
