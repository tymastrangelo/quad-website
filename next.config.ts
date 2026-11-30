import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // iOS fetches this file (no extension) to learn that joinonby.com/open links belong to the app;
  // it has to be served as JSON.
  // The address printed on table stands and other promo. It is temporary on purpose (307, never
  // cached): point `destination` at the App Store listing the day it goes live and no printed
  // code has to change.
  async redirects() {
    return [{ source: "/get", destination: "/elon", permanent: false }];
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
