import { androidOpen } from "@/lib/android";

export const APP_STORE_URL = "https://apps.apple.com/us/app/onby/id6837833026";

/* Google Play shows once the Android tester group is set (lib/android.ts). It goes to /android,
   which explains the two steps to join the test. */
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
      {androidOpen && (
        <StoreLink href="/android" src="/badge-google-play.svg" alt="Get it on Google Play" />
      )}
    </div>
  );
}
