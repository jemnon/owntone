import { createFileRoute, Link } from "@tanstack/react-router";
import { css } from "@owntone/styled-system/css";
import { Card } from "@owntone/ui";
import { A, B, DataTable, H3, LegalPage, List, P, type LegalSection } from "@/components/LegalPage";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy · Owntone" },
      {
        name: "description",
        content:
          "What Owntone collects through the app and owntone.app, why, who helps us handle it, and the choices you have.",
      },
    ],
  }),
  component: PrivacyPage,
});

const mail = <A href={`mailto:${SITE.email}`}>{SITE.email}</A>;

const sections: LegalSection[] = [
  {
    id: "information-we-collect",
    title: "Information we collect",
    content: (
      <>
        <H3>Information you give us</H3>
        <List
          items={[
            <>
              <B>Profile (optional):</B> a first name, the goals you pick and your comfortable humming note.
            </>,
            <>
              <B>Check-ins (optional):</B> how you feel before and after a session on a five-step scale from
              Tense to Calm, and any topics you choose, such as Work, Sleep or Feeling anxious.
            </>,
            <>
              <B>Account details, if you sign in:</B> with Sign in with Apple, your name and email address, or
              an Apple private relay address if you choose Hide My Email. With Google, your name and email
              address. We never see your Apple or Google password.
            </>,
            <>
              <B>Waitlist and support:</B> your email address when you join the waitlist on owntone.app, and
              anything you send us when you contact us.
            </>,
          ]}
        />
        <H3>Information created when you use Owntone</H3>
        <List
          items={[
            <>
              <B>Session measurements:</B> during a session, the app measures your pitch, how long each hum
              lasts, your breath pace and how steadily you hold a note. It saves results such as session
              length, longest hum and time on your note, with the date, time and activity.
            </>,
            <>
              <B>Progress and settings:</B> streaks, levels, milestones and app preferences.
            </>,
            <>
              <B>Subscription status:</B> Apple tells us which plan you have, your trial and renewal dates, and
              transaction IDs. Apple handles payment, and we never receive your card details.
            </>,
          ]}
        />
        <H3>Microphone audio</H3>
        <P>
          Owntone uses your microphone only during sessions, practice tries and the hum check, and only after
          you allow it. Sound is analyzed on your iPhone or Apple Watch as it happens and then discarded. We do
          not record, store, upload or listen to audio. We do not create voiceprints or use your voice to
          identify you.
        </P>
        <H3>Apple Health and Apple Watch (optional)</H3>
        <P>If you turn on Apple Health, Owntone can:</P>
        <List
          items={[
            "read heart rate variability (HRV) recorded during your sessions, to show how your body responded;",
            "save sessions to Apple Health as Mindful Minutes, and Apple Watch sessions as workouts so they count toward your Activity rings.",
          ]}
        />
        <P>
          You choose each permission in Apple's Health settings and can change it at any time in Settings ›
          Privacy & Security › Health › Owntone. We use Apple Health data only to provide these features. We
          never use it for advertising or marketing, never sell it, and never store it in iCloud.
        </P>
        <H3>Website</H3>
        <P>
          When you visit owntone.app, Cloudflare, our hosting provider, receives standard request information,
          such as your IP address, browser type and the page you asked for, so it can deliver and protect the
          site. owntone.app does not use advertising or cross-site tracking cookies.
        </P>
        <H3>Diagnostics</H3>
        <P>
          If you choose to share analytics with app developers in your iPhone settings, Apple may give us
          anonymous crash reports and performance data.
        </P>
      </>
    ),
  },
  {
    id: "how-we-use-information",
    title: "How we use information",
    content: (
      <>
        <P>We use information to:</P>
        <List
          items={[
            "run sessions, give live feedback, and show your progress, streaks and Journey;",
            "tune sessions to your comfortable note and goals, and greet you by name;",
            "sync and back up your data across your devices when you're signed in;",
            "manage subscriptions and free trials, including restoring purchases;",
            "send the notifications you turn on, such as reminders (these are scheduled on your device);",
            "email you when Owntone launches if you joined the waitlist, and reply when you contact us;",
            "keep Owntone secure, prevent abuse and fix bugs;",
            "comply with the law and enforce our terms.",
          ]}
        />
        <P>
          We don't use your information for advertising, we don't sell it, and we don't build profiles for
          anyone else. We don't make decisions about you based only on automated processing that have legal or
          similarly significant effects.
        </P>
        <P>
          <B>Research (optional, not active yet).</B> We may later invite you to contribute de-identified
          session measurements and check-ins to research on humming and breathing. Your data will be included
          only if you opt in through a separate, clear request, and you can stop at any time.
        </P>
      </>
    ),
  },
  {
    id: "where-information-is-stored",
    title: "Where your information is stored",
    content: (
      <List
        items={[
          <>
            <B>On your device:</B> if you don't sign in, your data stays on your iPhone and Apple Watch and is
            removed when you delete the app.
          </>,
          <>
            <B>In your Owntone account:</B> if you sign in, your profile, sessions, check-ins and settings are
            stored with Supabase, our database provider, on servers in the United States (Ohio).
          </>,
          <>
            <B>Waitlist emails</B> are stored with Supabase too.
          </>,
        ]}
      />
    ),
  },
  {
    id: "who-we-share-with",
    title: "Who we share information with",
    content: (
      <>
        <P>
          We share personal information only as needed to run Owntone, with service providers that are bound
          by contract to protect it and to use it only on our behalf:
        </P>
        <DataTable
          columns={["Provider", "What they do for us", "Information involved"]}
          rows={[
            [
              "Supabase",
              "Database, sign-in, storage and the waitlist",
              "Account details, profile, sessions, check-ins, waitlist email addresses",
            ],
            [
              "Apple",
              "Sign in with Apple, App Store payments, Apple Health, notifications",
              "Account and subscription information",
            ],
            ["Google", "Google Sign-In", "Name and email address"],
            ["Cloudflare", "Hosting and protecting owntone.app", "Website request information"],
          ]}
        />
        <P>Apple's and Google's own privacy policies apply to what they collect when you use their services.</P>
        <P>
          We may also disclose information when the law requires it, to protect someone's safety or rights, or
          as part of a merger, acquisition or sale of assets. In that case this policy keeps applying to your
          information, and we'll tell you before it becomes subject to a different policy.
        </P>
        <P>
          We have not sold personal information or shared it for cross-context behavioral advertising.
        </P>
      </>
    ),
  },
  {
    id: "how-long-we-keep-information",
    title: "How long we keep information",
    content: (
      <List
        items={[
          <>
            <B>Account data:</B> for as long as you have an account. When you delete your account, we delete
            your data from our active systems within 30 days and from backups within [90 days].
          </>,
          <>
            <B>Waitlist emails:</B> until [12 months] after launch, or until you unsubscribe.
          </>,
          <>
            <B>Support messages:</B> up to two years.
          </>,
          <>
            <B>Website request logs:</B> up to [30 days].
          </>,
          <>
            <B>Purchase records:</B> as long as tax and accounting laws require, without any session or health
            data.
          </>,
          <>
            <B>Data on your device:</B> until you delete it or the app.
          </>,
        ]}
      />
    ),
  },
  {
    id: "your-choices-and-rights",
    title: "Your choices and rights",
    content: (
      <>
        <P>Everyone can:</P>
        <List
          items={[
            "use Owntone without an account, and skip the optional profile and check-ins;",
            "turn microphone, Apple Health and notification access on or off in iPhone Settings;",
            "see and download a copy of their data (You › Privacy & data › Export my data, or email us);",
            "correct their profile in the app;",
            "delete their account and data (You › Account › Delete account), which also revokes Sign in with Apple;",
            "withdraw any consent they've given;",
            "unsubscribe from emails using the link in every email.",
          ]}
        />
        <P>
          Depending on where you live, including California and other US states, the UK and the EU, you may
          have legal rights to know about, access, correct, delete and receive a portable copy of your personal
          information; to opt out of its sale or sharing, targeted advertising and profiling; and to limit how
          sensitive information is used. We give these rights to everyone. We don't sell or share personal
          information for targeted advertising, we use sensitive information only to provide the features you
          ask for, and we honor Global Privacy Control signals.
        </P>
        <P>
          <B>How to make a request.</B> Use the tools in the app or email {mail}. We'll confirm the request
          comes from you through your signed-in account or your email address, and respond within 45 days. If
          we need more time, we'll tell you why within that period and take up to 45 more days. You can use an
          authorized agent. We won't charge you or treat you differently for using your rights.
        </P>
        <P>
          <B>Appeals.</B> If we turn down your request, you can appeal by replying to our decision with
          "Appeal." We'll respond in writing within 45 days. If you disagree with the outcome, you can contact
          your state attorney general.
        </P>
      </>
    ),
  },
  {
    id: "children",
    title: "Children",
    content: (
      <P>
        Owntone is not meant for children under 13, and we don't knowingly collect their personal information.
        If you believe a child under 13 has given us information, email {mail} and we'll delete it.
      </P>
    ),
  },
  {
    id: "security",
    title: "Security",
    content: (
      <>
        <List
          items={[
            "Information is encrypted in transit and at rest in our database.",
            "Sign-in tokens are stored in your iPhone's Keychain.",
            "Only people who need access to run Owntone can reach personal information.",
          ]}
        />
        <P>
          No system is perfectly secure. If a breach affects your information, we'll notify you and regulators
          as the law requires.
        </P>
      </>
    ),
  },
  {
    id: "outside-the-united-states",
    title: "If you're outside the United States",
    content: (
      <>
        <P>
          Owntone is operated from the United States and is available in most countries where the App Store
          operates. It is not offered in mainland China, Russia or Belarus, or in countries subject to
          comprehensive U.S. sanctions.
        </P>
        <P>
          If you're in the EU, the UK or a region with similar laws, we rely on these legal bases: contract (to
          provide the app you asked for), consent (microphone, Apple Health, check-ins, emails and research)
          and legitimate interests (security and improving the app). Our representative in the EU is [EU
          REPRESENTATIVE] and in the UK is [UK REPRESENTATIVE]. Your information may be transferred to the
          United States with appropriate safeguards, such as Standard Contractual Clauses. You can also
          complain to your local data protection authority.
        </P>
      </>
    ),
  },
  {
    id: "health-information",
    title: "Health information and medical use",
    content: (
      <P>
        Owntone is a wellness app. It is not a medical device, it doesn't diagnose or treat any condition, and
        it isn't covered by HIPAA.
      </P>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    content: (
      <P>
        We'll post any changes on this page and update the effective date. If a change is significant, or we
        want to use your information in a new way, we'll tell you in the app or by email first and ask for your
        consent where required.
      </P>
    ),
  },
  {
    id: "contact-us",
    title: "Contact us",
    content: (
      <address className={css({ fontStyle: "normal", textStyle: "body" })}>
        {SITE.legalEntity}
        <br />
        {SITE.address}
        <br />
        {mail}
      </address>
    ),
  },
];

function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      effectiveDate="December 16, 2026"
      intro={
        <>
          <p>
            Owntone is a guided humming, breathing and singing app for iPhone and Apple Watch, made by Owntone,
            LLC ("Owntone," "we," "us"). This policy explains what we collect through the Owntone app and
            owntone.app, why we collect it, who helps us handle it, and the choices you have.
          </p>
          <p>
            If you want details on health-related data specifically, or you live in Washington or Nevada, please
            also read our{" "}
            <Link
              to="/health-privacy"
              className={css({ color: "text.accent", textDecoration: "underline", textUnderlinePosition: "from-font" })}
            >
              Consumer Health Data Privacy Policy
            </Link>
            .
          </p>
        </>
      }
      summary={
        <Card
          as="aside"
          radius="xl"
          aria-labelledby="short-version"
          className={css({ paddingInline: { base: "22px", md: "36px" }, py: { base: "24", md: "32" } })}
        >
          <h2 id="short-version" className={css({ textStyle: "title3", mb: "14" })}>
            The short version
          </h2>
          <List
            items={[
              <>
                <B>Your voice stays on your iPhone.</B> Owntone listens to measure your hum as it happens. It
                never records, stores or uploads audio.
              </>,
              <>
                <B>An account is optional.</B> Without one, your sessions stay on your device.
              </>,
              <>
                <B>We don't sell your data</B> or share it for advertising, and we never use Apple Health data
                for marketing.
              </>,
              <>
                <B>You're in control.</B> You can see, download or delete your data at any time, in the app or
                by emailing {mail}.
              </>,
            ]}
          />
        </Card>
      }
      sections={sections}
    />
  );
}
