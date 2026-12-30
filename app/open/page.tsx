import type { Metadata } from "next";
import { OpenPage } from "@/components/site/open-page";
import { shareMeta } from "@/lib/share";

// Where links shared from the app land for someone who doesn't have it (or whose phone didn't hand
// the link straight to the app). Shows nothing about the event itself: campus content needs a sign-in.
const title = "Open in onby";
const description = "A link shared from the onby app.";

export const metadata: Metadata = {
  title,
  description,
  robots: { index: false, follow: false },
  ...shareMeta({ path: "/open", title, description }),
};

export default OpenPage;
