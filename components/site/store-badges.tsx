import Link from "next/link";
import { ANDROID_GET_URL, androidLive } from "@/lib/android";

export const APP_STORE_URL = "https://apps.apple.com/us/app/onby/id6837833026";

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

/* Google's own badge is for driving downloads, so it waits until there is something to download. */
function AndroidSoon() {
  return (
    <Link
      href="/android"
      className="flex h-13 flex-col justify-center rounded-lg border border-line bg-surface-2 px-5 text-left transition-[opacity,transform] hover:opacity-85 active:scale-[0.96]"
    >
      <span className="text-xs text-ink-soft">Coming this spring</span>
      <span className="text-lg leading-tight font-semibold text-ink">Android</span>
    </Link>
  );
}

export function StoreBadges() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <StoreLink href={APP_STORE_URL} src="/badge-app-store.svg" alt="Download on the App Store" />
      {androidLive ? (
        <StoreLink href={ANDROID_GET_URL} src="/badge-google-play.svg" alt="Get it on Google Play" />
      ) : (
        <AndroidSoon />
      )}
    </div>
  );
}
