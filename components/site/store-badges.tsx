export const APP_STORE_URL = "https://apps.apple.com/us/app/onby/id6837833026";

/* iPhone only for now. When the Google Play listing is live, add a second StoreLink with
   public/badge-google-play.svg. */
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
    </div>
  );
}
