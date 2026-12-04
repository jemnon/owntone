import { createFileRoute, Link } from "@tanstack/react-router";
import { css } from "@owntone/styled-system/css";
import { Logo, Pill, WaitlistForm } from "@owntone/ui";
import { HumHorizon } from "@/components/HumHorizon";
import { SiteFooter } from "@/components/SiteFooter";
import { SITE } from "@/lib/site";
import { joinWaitlist } from "@/lib/waitlist";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Owntone · Hum your way to calm" },
      {
        name: "description",
        content:
          "A humming app that listens. Owntone shows you, live, when your exhale is long and your note is steady. Coming soon to iPhone and Apple Watch.",
      },
    ],
  }),
  component: HomePage,
});

const showFromMd = css({ display: { base: "none", md: "inline" } });

function HomePage() {
  return (
    <div
      data-theme="dark"
      className={css({
        bg: "bg.session",
        color: "text.primary",
        minH: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        overflowX: "clip",
      })}
    >
      <header
        className={css({
          w: "full",
          maxW: "content",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          px: { base: "20", md: "40" },
          py: { base: "16", md: "24" },
        })}
      >
        <Link to="/" aria-label="Owntone home">
          <Logo
            tone="color-on-dark"
            title=""
            className={css({ w: { base: "156px", md: "192px" }, h: "auto" })}
          />
        </Link>
        <nav aria-label="Social">
          <ul
            className={css({
              display: "flex",
              gap: { base: "18px", md: "28px" },
              textStyle: { base: "footnote", md: "subheadline" },
            })}
          >
            {SITE.social.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className={css({ color: "text.secondary", _hover: { color: "text.primary" } })}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main
        className={css({
          w: "full",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: { base: "22px", md: "28" },
          px: { base: "20", md: "40" },
          pt: { base: "48", md: "88" },
          pb: { base: "36px", md: "48" },
          textAlign: "center",
        })}
      >
        <Pill
          className={css({
            gap: { base: "8", md: "10" },
            px: { base: "14", md: "16" },
            py: { base: "6", md: "8" },
            textStyle: { base: "footnote", md: "subheadline" },
          })}
        >
          Coming soon to iPhone and Apple Watch
        </Pill>

        <h1 className={css({ textStyle: { base: "web.heroCompact", md: "web.hero" } })}>
          Hum your way <br className={showFromMd} />
          to calm.
        </h1>

        <p
          className={css({
            maxW: "600px",
            color: "text.secondary",
            textStyle: { base: "body", md: "web.lead" },
          })}
        >
          A humming app that listens. Owntone shows you, live, when your exhale is long and your note is
          steady<span className={showFromMd}>, in sessions about five minutes long</span>.
        </p>

        <section
          id="waitlist"
          aria-label="Join the waitlist"
          className={css({
            w: "full",
            maxW: "560px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: { base: "22px", md: "14" },
            pt: { md: "12" },
            scrollMarginTop: "24",
          })}
        >
          <WaitlistForm onJoin={(email) => joinWaitlist(email)} layout="responsive" />
          <p className={css({ textStyle: "footnote", color: "text.secondary" })}>
            One email when we launch. Unsubscribe anytime. See our{" "}
            <Link
              to="/privacy"
              className={css({ color: "text.primary", textDecoration: "underline", textUnderlinePosition: "from-font" })}
            >
              Privacy Policy
            </Link>
            .
          </p>
        </section>
      </main>

      <HumHorizon />
      <SiteFooter variant="landing" />
    </div>
  );
}
