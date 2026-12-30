/* Where the Android app is. Change ANDROID_STAGE and the badges, the copy, /android, /open and
   /get all follow.
   "soon"    nothing to install yet
   "early"   a Google Play closed test: join the tester group, then opt in on Google Play
   "public"  a normal Google Play listing */
export type AndroidStage = "soon" | "early" | "public";

export const ANDROID_STAGE = "soon" as AndroidStage;

// The Google Group's join page. "early" needs it, and the build stops if it is missing.
export const TESTER_GROUP_URL: string = "";

// Google's opt-in page for the closed test. It only works for members of the tester group.
export const PLAY_OPT_IN_URL = "https://play.google.com/apps/testing/com.joinonby.app";

export const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.joinonby.app";

if (ANDROID_STAGE === "early" && !TESTER_GROUP_URL) {
  throw new Error("lib/android.ts: set TESTER_GROUP_URL before opening early access");
}

export const androidLive = ANDROID_STAGE !== "soon";

// Where someone on Android goes to get the app.
export const ANDROID_GET_URL = ANDROID_STAGE === "public" ? PLAY_STORE_URL : "/android";

const COPY: Record<AndroidStage, { cta: string; faq: string }> = {
  soon: {
    cta: "Free. On iPhone now, on Android this spring.",
    faq: "The App Store, if you have an iPhone. Android is coming this spring.",
  },
  early: {
    cta: "Free. On iPhone, and in early access on Android.",
    faq: "The App Store on iPhone. On Android, onby is in early access on Google Play, and joinonby.com/android shows you how to get it.",
  },
  public: {
    cta: "Free on iPhone and Android.",
    faq: "The App Store on iPhone, or Google Play on Android.",
  },
};

export const ANDROID_COPY = COPY[ANDROID_STAGE];
