import type { Metadata } from "next";
import { Landing } from "@/components/site/landing";

// Title, description and link preview come from the layout. The canonical stays here so other pages don't inherit it.
export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return <Landing initial="onby" />;
}
