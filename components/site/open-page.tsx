import { Footer } from "@/components/site/footer";
import { Navbar } from "@/components/site/navbar";
import { OpenInApp } from "@/components/site/open-in-app";
import { CAMPUSES } from "@/lib/campus";

// The page behind /open and its three typed versions (/open/event, /open/club, /open/post).
export function OpenPage() {
  return (
    <div data-campus="onby">
      <Navbar campus={CAMPUSES.onby} />
      <main className="mx-auto max-w-3xl px-6 pt-36 pb-24">
        <OpenInApp />
      </main>
      <Footer campus={CAMPUSES.onby} />
    </div>
  );
}
