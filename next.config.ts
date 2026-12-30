import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // iOS fetches this file (no extension) to learn that joinonby.com/open links belong to the app;
  // it has to be served as JSON.
  // Android reads /.well-known/assetlinks.json for the same links. Its fingerprint is a placeholder:
  // replace it with the Play App Signing SHA-256 from Play Console before this goes live. A placeholder
  // live is harmless (Android just opens the website instead of the app), but do not merge it that way.
  // The address printed on table stands and other promo. It is temporary on purpose (307, never
  // cached), so it can point somewhere else later (say, a page that picks the store per phone once
  // Android is out) and no printed code has to change.
  async redirects() {
    return [
      { source: "/get", destination: "https://apps.apple.com/us/app/onby/id6837833026", permanent: false },
    ];
  },
  // A shared link's preview says whether it is an event, a club or a post. The address doesn't change.
  async rewrites() {
    return {
      beforeFiles: ["event", "club", "post"].map((kind) => ({
        source: "/open",
        has: [{ type: "query" as const, key: "to", value: `/${kind}/.*` }],
        destination: `/open/${kind}`,
      })),
      afterFiles: [],
      fallback: [],
    };
  },
  async headers() {
    return [
      {
        source: "/.well-known/apple-app-site-association",
        headers: [{ key: "Content-Type", value: "application/json" }],
      },
      {
        source: "/.well-known/assetlinks.json",
        headers: [{ key: "Content-Type", value: "application/json" }],
      },
    ];
  },
};

export default nextConfig;
