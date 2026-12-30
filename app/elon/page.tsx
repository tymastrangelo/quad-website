import type { Metadata } from "next";
import { Landing } from "@/components/site/landing";
import { CAMPUSES } from "@/lib/campus";
import { shareMeta } from "@/lib/share";

export const metadata: Metadata = {
  title: CAMPUSES.elon.title,
  description: CAMPUSES.elon.description,
  alternates: { canonical: "/elon" },
  ...shareMeta({
    path: "/elon",
    title: "onby for Elon | Everything happening on campus. Come on by.",
    description: CAMPUSES.elon.description,
    image: "elon",
  }),
};

export default function ElonHome() {
  return <Landing initial="elon" />;
}
