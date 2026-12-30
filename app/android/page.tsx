import type { Metadata } from "next";
import { Footer } from "@/components/site/footer";
import { Navbar } from "@/components/site/navbar";
import { APP_STORE_URL } from "@/components/site/store-badges";
import { ANDROID_STAGE, PLAY_OPT_IN_URL, PLAY_STORE_URL, TESTER_GROUP_URL } from "@/lib/android";
import { CAMPUSES } from "@/lib/campus";
import { shareMeta } from "@/lib/share";

const title = "onby for Android";
const description = {
  soon: "onby is coming to Android this spring. It’s on iPhone now.",
  early: "Get onby early on Android through Google Play.",
  public: "Get onby on Google Play.",
}[ANDROID_STAGE];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/android" },
  ...shareMeta({ path: "/android", title, description }),
};

const button =
  "inline-flex h-12 items-center rounded-full bg-brand px-6 text-base font-semibold text-white transition-transform duration-150 active:scale-[0.96]";
const lead = "mt-4 max-w-[60ch] text-lg leading-relaxed text-pretty text-ink-soft";

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <li className="flex gap-5 border-t border-line pt-6">
      <span className="font-display text-2xl font-extrabold text-brand">{n}</span>
      <div>
        <h2 className="text-lg font-semibold">{title}</h2>
        {children}
      </div>
    </li>
  );
}

function Soon() {
  return (
    <>
      <p className={lead}>
        It’s coming this spring. It will be on Google Play, and it will be free, same as on iPhone.
      </p>
      <p className="mt-6 text-sm text-ink-soft">
        Have an iPhone too?{" "}
        <a href={APP_STORE_URL} className="font-medium text-brand hover:underline">
          Get onby on the App Store
        </a>
        .
      </p>
    </>
  );
}

function Early() {
  return (
    <>
      <p className={lead}>
        onby is in early access on Google Play. There are two steps, both on your phone, signed in to
        the Google account you use for Google Play. After that it updates like any other app.
      </p>
      <ol className="mt-10 flex flex-col gap-6">
        <Step n={1} title="Join the early access group">
          <p className="mt-2 mb-4 text-pretty text-ink-soft">Tap Join group on the page that opens.</p>
          <a href={TESTER_GROUP_URL} className={button}>
            Join the group
          </a>
        </Step>
        <Step n={2} title="Get onby on Google Play">
          <p className="mt-2 mb-4 text-pretty text-ink-soft">
            Tap Become a tester, then follow the link there to download it.
          </p>
          <a href={PLAY_OPT_IN_URL} className={button}>
            Open Google Play
          </a>
        </Step>
      </ol>
    </>
  );
}

function Public() {
  return (
    <>
      <p className={lead}>It’s on Google Play, and it’s free. Sign in with your school email.</p>
      <a href={PLAY_STORE_URL} className={`mt-8 ${button}`}>
        Open Google Play
      </a>
    </>
  );
}

const BODY = { soon: Soon, early: Early, public: Public }[ANDROID_STAGE];

export default function AndroidPage() {
  return (
    <div data-campus="onby">
      <Navbar campus={CAMPUSES.onby} />
      <main className="mx-auto max-w-3xl px-6 pt-36 pb-24">
        <h1 className="font-display text-4xl leading-[1.1] font-extrabold tracking-[-0.02em] text-balance md:text-5xl">
          onby for Android<span className="text-coral">.</span>
        </h1>
        <BODY />
      </main>
      <Footer campus={CAMPUSES.onby} />
    </div>
  );
}
