// Android early access runs as a Google Play closed test until Google lets the app go public
// (new personal developer accounts need 12 testers opted in for 14 days first).
// A tester joins the Google Group, then opts in on Play. Set ANDROID_TESTER_GROUP_URL to the
// group's join page once it exists; until then /android says early access opens soon, the Google
// Play badge keeps its "Coming soon" bubble and /get sends every phone to the App Store.
export const ANDROID_TESTER_GROUP_URL: string = "https://groups.google.com/g/onby-android-testers";

// Google's opt-in page for the closed test. It only works for members of the tester group.
export const PLAY_OPT_IN_URL = "https://play.google.com/apps/testing/com.joinonby.app";

export const androidOpen = ANDROID_TESTER_GROUP_URL !== "";
