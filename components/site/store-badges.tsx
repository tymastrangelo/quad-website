"use client";

import { useEffect, useState } from "react";
import { androidOpen } from "@/lib/android";

export const APP_STORE_URL = "https://apps.apple.com/us/app/onby/id6837833026";

/* Google Play isn't live yet, so its badge pops a "coming soon" bubble
   instead of linking out. When it goes live, swap it for a StoreLink. */
function ComingSoonBadge({ src, alt }: { src: string; alt: string }) {
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    if (!pressed) return;
    const timer = setTimeout(() => setPressed(false), 2400);
    return () => clearTimeout(timer);
  }, [pressed]);

  return (
    <span className="relative">
      {pressed && (
        <span
          role="status"
          className="animate-in fade-in slide-in-from-bottom-1 pointer-events-none absolute -top-11 left-1/2 -translate-x-1/2 rounded-full bg-ink px-4 py-1.5 text-xs font-semibold whitespace-nowrap text-canvas shadow-soft"
        >
          Coming soon
        </span>
      )}
      <button
        type="button"
        onClick={() => setPressed(true)}
        aria-label={`${alt}, coming soon`}
        className="cursor-pointer rounded-lg transition-[opacity,transform] hover:opacity-85 enabled:active:scale-[0.96]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} className="h-13 w-auto" />
      </button>
    </span>
  );
}

function StoreLink({ href, src, alt }: { href: string; src: string; alt: string }) {
  return (
    <a
      href={href}
      className="rounded-lg transition-[opacity,transform] hover:opacity-85 active:scale-[0.96]"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} className="h-13 w-auto" />
    </a>
  );
}

export function StoreBadges() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <StoreLink
        href={APP_STORE_URL}
        src="/badge-app-store.svg"
        alt="Download on the App Store"
      />
      {androidOpen ? (
        <StoreLink href="/android" src="/badge-google-play.svg" alt="Get it on Google Play" />
      ) : (
        <ComingSoonBadge src="/badge-google-play.svg" alt="Get it on Google Play" />
      )}
    </div>
  );
}
