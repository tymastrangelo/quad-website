import type { Metadata } from "next";

/* Link previews. Next replaces openGraph whole instead of merging it, so each
   page builds its full block here. The twitter tags fill in from openGraph. */

const IMAGES = {
  onby: {
    url: "/og/onby.png",
    width: 1200,
    height: 630,
    alt: "onby. Everything happening on campus. Come on by.",
  },
  elon: {
    url: "/og/elon.png",
    width: 1200,
    height: 630,
    alt: "onby for Elon. Everything happening on campus. Come on by.",
  },
};

export function shareMeta({
  path,
  title,
  description,
  image = "onby",
}: {
  path?: string;
  title: string;
  description: string;
  image?: keyof typeof IMAGES;
}): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: { title, description, url: path, type: "website", images: [IMAGES[image]] },
    twitter: { card: "summary_large_image" },
  };
}
