import type { Metadata } from "next";
import { OpenPage } from "@/components/site/open-page";
import { shareMeta } from "@/lib/share";

// The same page as /open, with a preview title that says what was shared. next.config.ts serves
// these for /open?to=/event/… and so on, so the address stays the same and every page stays static.
// Only the type is used: what the event, club or post is stays behind the sign-in.
const TITLES: Record<string, string> = {
  event: "An event shared from onby",
  club: "A club on onby",
  post: "A post shared from onby",
};
const description = "A link shared from the onby app.";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(TITLES).map((kind) => ({ kind }));
}

export async function generateMetadata({ params }: { params: Promise<{ kind: string }> }): Promise<Metadata> {
  const title = TITLES[(await params).kind];
  return {
    title,
    description,
    robots: { index: false, follow: false },
    // No address here: a preview that follows it to plain /open would lose the title.
    ...shareMeta({ title, description }),
  };
}

export default OpenPage;
