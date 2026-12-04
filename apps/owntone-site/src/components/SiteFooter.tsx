import { Link } from "@tanstack/react-router";
import { css, cx } from "@owntone/styled-system/css";
import { COPYRIGHT, SITE } from "@/lib/site";

const legalLinks = [
  { to: "/privacy", label: "Privacy Policy" },
  { to: "/health-privacy", label: "Consumer Health Data Privacy Policy" },
] as const;

const link = css({
  color: "text.primary",
  textDecoration: "underline",
  textUnderlinePosition: "from-font",
  _hover: { color: "text.accent" },
});

/**
 * `landing`: on small screens the links stack as large tap targets above the copyright.
 * `legal`: one wrapping row everywhere.
 */
export function SiteFooter({ variant }: { variant: "landing" | "legal" }) {
  const isLanding = variant === "landing";
  return (
    <footer
      className={cx(
        css({
          w: "full",
          maxW: isLanding ? "content" : "1280px",
          mx: "auto",
          borderTop: "1px solid token(colors.line.default)",
          display: "flex",
          flexWrap: "wrap",
          alignItems: { md: "center" },
          justifyContent: "space-between",
          rowGap: "12",
          columnGap: "24",
          px: { base: "20", md: "40" },
          textStyle: "footnote",
        }),
        isLanding
          ? css({
              flexDirection: { base: "column-reverse", md: "row" },
              alignItems: { base: "flex-start" },
              rowGap: { base: "14", md: "12" },
              pt: "24",
              pb: { base: "40", md: "32" },
            })
          : css({ pt: { base: "24", md: "28" }, pb: "40" }),
      )}
    >
      <p className={css({ color: "text.secondary" })}>{COPYRIGHT}</p>
      <nav aria-label="Legal">
        <ul
          className={cx(
            css({ display: "flex", flexWrap: "wrap", columnGap: "24", rowGap: "8" }),
            isLanding &&
              css({
                flexDirection: { base: "column", md: "row" },
                rowGap: { base: "14", md: "8" },
                "& a": {
                  display: { base: "flex", md: "inline" },
                  alignItems: "center",
                  minH: { base: "32px", md: "auto" },
                  textStyle: { base: "subheadline", md: "footnote" },
                },
              }),
          )}
        >
          {legalLinks.map((item) => (
            <li key={item.to}>
              <Link to={item.to} className={link}>
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <a href={`mailto:${SITE.email}`} className={link}>
              Contact
            </a>
          </li>
        </ul>
      </nav>
    </footer>
  );
}
