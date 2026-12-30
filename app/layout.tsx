import type { Metadata, Viewport } from "next";
import { Nunito } from "next/font/google";
import { MotionProvider } from "@/components/site/motion-provider";
import { shareMeta } from "@/lib/share";
import "./globals.css";

// Web fallback for the app's rounded display face (SF Pro Rounded on Apple).
const nunito = Nunito({
  variable: "--font-nunito",
  weight: ["700", "800", "900"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://joinonby.com"),
  title: "onby | Everything happening on campus",
  description:
    "onby puts the events and orgs at your school in one app. It works with the events system your campus already uses, or runs on its own if there isn’t one.",
  ...shareMeta({
    title: "onby | Everything happening on campus. Come on by.",
    description:
      "The events and orgs at your school in one app, alongside your campus’s events system or on its own.",
    path: "/",
  }),
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f4f0" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${nunito.variable} h-full`}>
      <body className="paper min-h-full font-sans">
        {/* Sections start invisible and fade in with JavaScript. Without it, show them as they are. */}
        <noscript>
          <style>{`[style*="opacity:0"]{opacity:1!important;transform:none!important;filter:none!important}`}</style>
        </noscript>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
