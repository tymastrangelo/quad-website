import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/site/footer";
import { Navbar } from "@/components/site/navbar";
import { Button } from "@/components/ui/button";
import { CAMPUSES } from "@/lib/campus";
import { shareMeta } from "@/lib/share";

const title = "Nothing here | onby";
const description = "There’s no page at this address.";

export const metadata: Metadata = {
  title,
  description,
  ...shareMeta({ title, description }),
};

export default function NotFound() {
  return (
    <div data-campus="onby">
      <Navbar campus={CAMPUSES.onby} />
      <main className="mx-auto max-w-3xl px-6 pt-36 pb-24">
        <h1 className="font-display text-4xl leading-[1.1] font-extrabold tracking-[-0.02em] text-balance md:text-5xl">
          Nothing here<span className="text-coral">.</span>
        </h1>
        <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-pretty text-ink-soft">
          I don’t have a page at this address, so the link may be old or part of it got cut off.
        </p>
        <Button
          asChild
          size="lg"
          className="mt-8 h-12 rounded-full bg-brand px-6 text-base font-semibold text-white transition-[background-color,scale] duration-150 ease-out hover:bg-brand-deep active:scale-[0.96]"
        >
          <Link href="/">Go to the home page</Link>
        </Button>
        <p className="mt-6 text-sm text-ink-soft">
          At Elon?{" "}
          <Link href="/elon" className="font-medium text-brand hover:underline">
            See onby for Elon
          </Link>
        </p>
      </main>
      <Footer campus={CAMPUSES.onby} />
    </div>
  );
}
