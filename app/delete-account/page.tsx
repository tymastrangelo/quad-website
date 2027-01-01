import type { Metadata } from "next";
import Link from "next/link";
import {
  B,
  LegalFootnote,
  LegalPage,
  LegalSection,
  Mail,
  P,
  UL,
} from "@/components/site/legal";
import { shareMeta } from "@/lib/share";

const title = "Delete your account | onby";
const description =
  "How to delete your onby account, what gets deleted, and what Quad Software, LLC keeps.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/delete-account" },
  ...shareMeta({ path: "/delete-account", title, description }),
};

export default function DeleteAccountPage() {
  return (
    <LegalPage
      title="Delete your onby account"
      effective="January 1, 2027"
      updated="January 1, 2027"
    >
      <div className="flex flex-col gap-4">
        <P>
          onby is made by Quad Software, LLC. You can delete your onby
          account at any time, and you don’t need to contact us to do it.
        </P>
      </div>

      <LegalSection title="How to delete it">
        <P>
          <B>In the app.</B> Open Profile, then tap Delete Account. Your
          account is deleted right away, and this can’t be undone.
        </P>
        <P>
          <B>By email.</B> If you can’t get into the app, email <Mail /> from
          your school email address and ask us to delete your account. We’ll
          take care of it within 30 days and email you when it’s done. We may
          need to confirm the account is yours first.
        </P>
      </LegalSection>

      <LegalSection title="What gets deleted">
        <UL>
          <li>Your account and your login</li>
          <li>
            Your profile: your name, profile photo, push notification token,
            and settings
          </li>
          <li>The clubs you follow and any club admin roles you had</li>
          <li>Events you saved and events you said you’re going to</li>
          <li>
            Posts you wrote, the images on them, and your comments and likes
          </li>
          <li>Requests you sent to join a club</li>
          <li>
            Your notifications (ones you received and ones you sent) and your
            notification settings
          </li>
          <li>Your block list, and anyone else’s block of you</li>
          <li>Your usage records and your feedback answers</li>
          <li>Club registrations you sent that were never approved</li>
        </UL>
      </LegalSection>

      <LegalSection title="What we keep">
        <P>
          A few records stay because they belong to a club or to your school,
          not to you. Where they named you, your account and email are removed
          from them.
        </P>
        <UL>
          <li>
            Reports you filed about an event or post stay as moderation
            records, but are no longer linked to you.
          </li>
          <li>
            If someone reported one of your posts, the report keeps its copy of
            that post without your account on it. A post image that a report
            shows is removed once the report is handled, or 30 days after the
            report closes.
          </li>
          <li>
            Club registrations of yours that were approved, and requests you
            made for a school-wide notification, stay as records of what was
            requested, with your account and email removed.
          </li>
          <li>
            If a club listed your account email as its contact, that email is
            removed from the club. Other club contact addresses stay.
          </li>
          <li>
            Clubs and events, including club logos, banners, and event images,
            stay with the club.
          </li>
          <li>
            If you were an admin, admin logs keep an ID for the actions you
            took, with no name or email.
          </li>
          <li>
            School-managed lists kept by email address, such as admin lists
            and the sign-in allowlist, are removed by your school’s admin,
            not by deleting your account.
          </li>
          <li>
            If your account was suspended, your email stays on the suspended
            list, so deleting the account doesn’t lift the suspension.
          </li>
        </UL>
        <P>
          Full details, including backup copies, are in our{" "}
          <Link href="/privacy" className="font-medium text-brand hover:underline">
            Privacy Policy
          </Link>
          .
        </P>
      </LegalSection>

      <LegalFootnote>
        © 2027 Quad Software, LLC. All rights reserved. onby and the onby
        mark are pending federal trademark registration (USPTO Serial No.
        99673569).
      </LegalFootnote>
    </LegalPage>
  );
}
