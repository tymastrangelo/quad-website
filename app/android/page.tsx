import type { Metadata } from "next";
import { Footer } from "@/components/site/footer";
import { Navbar } from "@/components/site/navbar";
import { ANDROID_TESTER_GROUP_URL, PLAY_OPT_IN_URL, androidOpen } from "@/lib/android";
import { CAMPUSES } from "@/lib/campus";

export const metadata: Metadata = {
  title: "onby for Android",
  description: "Get onby early on Android through Google Play.",
};

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <li className="flex gap-5 border-t border-line pt-6">
      <span className="numerals font-display text-2xl font-extrabold text-brand">{n}</span>
      <div>
        <h2 className="text-lg font-semibold">{title}</h2>
        <div className="mt-2 text-pretty text-ink-soft">{children}</div>
      </div>
    </li>
  );
}

const button =
  "mt-4 inline-flex rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-[opacity,transform] hover:opacity-90 active:scale-[0.96]";

export default function AndroidPage() {
  return (
    <div data-campus="onby">
      <Navbar campus={CAMPUSES.onby} />
      <main className="mx-auto max-w-3xl px-6 pt-36 pb-24">
        <h1 className="font-display text-4xl font-extrabold tracking-tight text-balance md:text-5xl">
          onby for Android
        </h1>
        {androidOpen ? (
          <>
            <p className="mt-6 max-w-[65ch] text-lg text-pretty text-ink-soft">
              onby is in early access on Google Play. It takes two taps on your phone, signed in to
              the Google account you use for the Play Store. After that it installs and updates like
              any other app.
            </p>
            <ol className="mt-12 flex flex-col gap-6">
              <Step n={1} title="Join the early access group">
                <p>Tap Join group. You won’t get any emails from it.</p>
                <a href={ANDROID_TESTER_GROUP_URL} className={button}>
                  Join group
                </a>
              </Step>
              <Step n={2} title="Get onby on Google Play">
                <p>Tap Become a tester, then Download it on Google Play.</p>
                <a href={PLAY_OPT_IN_URL} className={button}>
                  Open Google Play
                </a>
              </Step>
            </ol>
          </>
        ) : (
          <p className="mt-6 max-w-[65ch] text-lg text-pretty text-ink-soft">
            Early access on Google Play opens soon. On iPhone, onby is on the App Store now.
          </p>
        )}
      </main>
      <Footer campus={CAMPUSES.onby} />
    </div>
  );
}
