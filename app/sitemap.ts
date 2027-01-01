import type { MetadataRoute } from "next";

// Every page meant to be found by search. /open is not: it only catches links shared from the app.
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/elon", "/privacy", "/terms", "/delete-account"].map((path) => ({ url: `https://joinonby.com${path}` }));
}
