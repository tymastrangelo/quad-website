import type { NextConfig } from "next";
import { androidOpen } from "./lib/android";

const nextConfig: NextConfig = {
  // iOS fetches this file (no extension) to learn that joinonby.com/open links belong to the app;
  // it has to be served as JSON.
  // The address printed on table stands and other promo. It is temporary on purpose (307, never
  // cached), so it can point somewhere else later (say, a page that picks the store per phone once
  // Android is out) and no printed code has to change.
  // Android phones go to /android (Google Play early access) once it is open; everything else to
  // the App Store. The first matching rule wins.
  async redirects() {
    return [
      ...(androidOpen
        ? [
            {
              source: "/get",
              has: [{ type: "header" as const, key: "user-agent", value: ".*Android.*" }],
              destination: "/android",
              permanent: false,
            },
          ]
        : []),
      { source: "/get", destination: "https://apps.apple.com/us/app/onby/id6837833026", permanent: false },
    ];
  },
  async headers() {
    return [
      {
        source: "/.well-known/apple-app-site-association",
        headers: [{ key: "Content-Type", value: "application/json" }],
      },
    ];
  },
};

export default nextConfig;
