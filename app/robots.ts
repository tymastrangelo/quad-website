import type { MetadataRoute } from "next";

// /open is left out on purpose: its own noindex only works if crawlers may read it.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://joinonby.com/sitemap.xml",
  };
}
