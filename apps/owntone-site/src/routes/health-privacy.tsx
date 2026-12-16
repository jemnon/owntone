import { createFileRoute, Link } from "@tanstack/react-router";
import { css } from "@owntone/styled-system/css";
import { A, B, DataTable, LegalPage, List, P, type LegalSection } from "@/components/LegalPage";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/health-privacy")({
  head: () => ({
    meta: [
      { title: "Consumer Health Data Privacy Policy · Owntone" },
      {
        name: "description",
        content:
          "How Owntone handles consumer health data under Washington's My Health My Data Act and Nevada law.",
      },
    ],
  }),
  component: HealthPrivacyPage,
});

const sections: LegalSection[] = [
  {
    id: "health-data-we-collect",
    title: "Consumer health data we collect, and how we use it",
    content: (
      <DataTable
        columns={["Category", "Examples", "Why we collect it and how we use it"]}
        rows={[
          [
            "Voice and breath measurements",
            "Hum length, breath pace, pitch steadiness, your comfortable note",
            "To run sessions, give live feedback and show your progress. Measured on your device; audio is never recorded.",
          ],
          [
            "Check-in responses",
            "How you feel before and after a session; topics such as Sleep or Feeling anxious",
            "To show you how sessions relate to how you feel.",
          ],
          [
            "Apple Health data you allow",
            "Heart rate variability (HRV) recorded during sessions",
            "To show how your body responded to a session.",
          ],
          ["Goals", "Goals you pick, such as better sleep or calmer breathing", "To suggest activities."],
          ["Inferences", "Progress trends drawn from the data above", "Shown only to you, inside the app."],
        ]}
      />
    ),
  },
  {
    id: "where-it-comes-from",
    title: "Where it comes from",
    content: (
      <List
        items={[
          "From you, when you set goals and answer check-ins.",
          "From your device's microphone, measured on your iPhone or Apple Watch.",
          "From Apple Health, only with your permission.",
        ]}
      />
    ),
  },
  {
    id: "health-data-we-share",
    title: "Consumer health data we share",
    content: (
      <>
        <P>We share consumer health data only as needed to provide the features you request:</P>
        <List
          items={[
            "If you have an Owntone account, the categories above are stored with our database provider so they sync across your devices.",
            "If you allow it, we write your sessions to Apple Health as Mindful Minutes and workouts.",
          ]}
        />
        <P>
          We don't sell consumer health data. We'll ask for your separate consent before sharing it for any other
          purpose. No third party collects consumer health data over time or across websites through Owntone.
        </P>
      </>
    ),
  },
  {
    id: "who-receives-it",
    title: "Who receives it",
    content: (
      <List
        items={[
          <>
            <B>Service provider (processor):</B> Supabase, which hosts our database and sign-in.
          </>,
          <>
            <B>Apple:</B> Apple Health, only when you choose to save sessions to it.
          </>,
          <>
            <B>Affiliates:</B> none.
          </>,
        ]}
      />
    ),
  },
  {
    id: "your-rights",
    title: "Your rights and how to use them",
    content: (
      <>
        <P>You have the right to:</P>
        <List
          items={[
            "confirm whether we collect, share or sell your consumer health data, and get a copy of it;",
            "get a list of every third party and affiliate we've shared it with, with a way to contact each one;",
            "withdraw your consent to our collection and sharing;",
            "have your consumer health data deleted. We delete it from our active systems, notify our processors and anyone we shared it with so they delete it too, and remove it from backups within six months.",
          ]}
        />
        <P>
          <B>How to make a request.</B> Use You › Privacy & data in the app or email{" "}
          <A href={`mailto:${SITE.email}`}>{SITE.email}</A>. You don't need to create an account to make a
          request. We respond within 45 days, and if we need more time we'll tell you why within that period and
          take up to 45 more days. Requests are free up to twice a year.
        </P>
        <P>
          <B>Appeals.</B> If we turn down your request, reply to our decision with "Appeal." We'll respond in
          writing within 45 days. If your appeal is denied, you can contact the Washington State Attorney General
          (<A href="https://www.atg.wa.gov">atg.wa.gov</A>) or the Nevada Attorney General (
          <A href="https://ag.nv.gov">ag.nv.gov</A>).
        </P>
      </>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    unnumbered: true,
    content: (
      <P>
        {SITE.legalEntity}, {SITE.address}, <A href={`mailto:${SITE.email}`}>{SITE.email}</A>
      </P>
    ),
  },
];

function HealthPrivacyPage() {
  return (
    <LegalPage
      title="Consumer Health Data Privacy Policy"
      titleMaxWidth="900px"
      effectiveDate="December 16, 2026"
      intro={
        <p>
          This policy explains how Owntone, LLC ("Owntone") handles consumer health data, as defined by
          Washington's My Health My Data Act and Nevada law, through the Owntone app and owntone.app. Our{" "}
          <Link
            to="/privacy"
            className={css({ color: "text.accent", textDecoration: "underline", textUnderlinePosition: "from-font" })}
          >
            Privacy Policy
          </Link>{" "}
          covers everything else.
        </p>
      }
      sections={sections}
    />
  );
}
