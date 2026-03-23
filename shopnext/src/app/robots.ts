import { MetadataRoute } from "next";

// Auto-generates /robots.txt — tells crawlers what to index
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"], // Don't index API routes
    },
    sitemap: "https://shopnext.vercel.app/sitemap.xml",
  };
}
