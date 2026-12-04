import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { css, cx } from "@owntone/styled-system/css";
import { button } from "@owntone/styled-system/recipes";
import { Logo } from "@owntone/ui";
import { SiteFooter } from "./SiteFooter";

export type LegalSection = {
  id: string;
  title: string;
  content: ReactNode;
  /** Leave out of the numbered list in "On this page". */
  unnumbered?: boolean;
};

type LegalPageProps = {
  title: string;
  effectiveDate: string;
  intro: ReactNode;
  /** Content between the title block and the sections, e.g. "The short version". */
  summary?: ReactNode;
  sections: LegalSection[];
  titleMaxWidth?: string;
};

const container = css({ w: "full", maxW: "1120px", mx: "auto", px: { base: "20", md: "40" } });

export function LegalPage({ title, effectiveDate, intro, summary, sections, titleMaxWidth }: LegalPageProps) {
  return (
    <div data-theme="light" className={css({ bg: "bg.canvas", color: "text.primary", minH: "100vh" })}>
      <header
        className={css({
          maxW: "1280px",
          mx: "auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          px: { base: "20", md: "40" },
          py: "20",
        })}
      >
        <Link to="/" aria-label="Owntone home">
          <Logo tone="color-on-light" title="" width={180} height={30} />
        </Link>
        <Link to="/" hash="waitlist" className={button({ variant: "tinted", size: "sm" })}>
          Join the waitlist
        </Link>
      </header>

      <main>
        <div
          className={cx(
            container,
            css({
              display: "flex",
              flexDirection: "column",
              gap: "16",
              pt: { base: "40", md: "72" },
              pb: { base: "32", md: summary ? "40" : "56" },
            }),
          )}
        >
          <p className={css({ textStyle: "web.overline", color: "text.accent" })}>Legal</p>
          <h1
            className={css({ textStyle: { base: "web.pageTitleCompact", md: "web.pageTitle" } })}
            style={titleMaxWidth ? { maxWidth: titleMaxWidth } : undefined}
          >
            {title}
          </h1>
          <p className={css({ textStyle: "subheadline", color: "text.secondary" })}>
            Effective {effectiveDate}
          </p>
          <div
            className={css({
              maxW: "prose",
              display: "flex",
              flexDirection: "column",
              gap: "16",
              textStyle: { base: "body", md: "web.intro" },
            })}
          >
            {intro}
          </div>
        </div>

        {summary && (
          <div className={cx(container, css({ pb: { base: "40", md: "56" } }))}>{summary}</div>
        )}

        <div
          className={cx(
            container,
            css({
              display: "grid",
              gridTemplateColumns: { base: "1fr", lg: "240px minmax(0, 736px)" },
              columnGap: "64",
              pb: "96",
            }),
          )}
        >
          <nav
            aria-label="On this page"
            className={css({
              display: { base: "none", lg: "flex" },
              flexDirection: "column",
              gap: "12",
              position: "sticky",
              top: "24",
              alignSelf: "start",
              color: "text.secondary",
            })}
          >
            <p className={css({ textStyle: "web.overline" })}>On this page</p>
            <ol className={css({ display: "flex", flexDirection: "column", gap: "12", textStyle: "subheadline" })}>
              {sections.map((section, index) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className={css({
                      color: "text.secondary",
                      textDecoration: "none",
                      _hover: { color: "text.primary", textDecoration: "underline" },
                    })}
                  >
                    {section.unnumbered ? section.title : `${index + 1}. ${section.title}`}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className={css({ display: "flex", flexDirection: "column", gap: "56" })}>
            {sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                aria-labelledby={`${section.id}-title`}
                className={css({
                  display: "flex",
                  flexDirection: "column",
                  gap: "14",
                  scrollMarginTop: "24",
                })}
              >
                <h2 id={`${section.id}-title`} className={css({ textStyle: "title2" })}>
                  {section.title}
                </h2>
                {section.content}
              </section>
            ))}
          </div>
        </div>
      </main>

      <SiteFooter variant="legal" />
    </div>
  );
}

/* ---- Prose building blocks (Figma: Body 17/24, Headline 17/22, bulleted lists) ---- */

export function H3({ children }: { children: ReactNode }) {
  return <h3 className={css({ textStyle: "headline" })}>{children}</h3>;
}

export function P({ children }: { children: ReactNode }) {
  return <p className={css({ textStyle: "body" })}>{children}</p>;
}

export function List({ items }: { items: ReactNode[] }) {
  return (
    <ul className={css({ listStyleType: "disc", pl: "1.5em", textStyle: "body" })}>
      {items.map((item, index) => (
        // Static legal copy: order never changes.
        // oxlint-disable-next-line react/no-array-index-key
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

export function B({ children }: { children: ReactNode }) {
  return <strong className={css({ fontWeight: "semibold" })}>{children}</strong>;
}

export function A({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className={css({
        color: "text.accent",
        textDecoration: "underline",
        textUnderlinePosition: "from-font",
      })}
    >
      {children}
    </a>
  );
}

export function DataTable({
  columns,
  rows,
}: {
  columns: [string, string, string];
  rows: [string, string, string][];
}) {
  const cell = css({ textAlign: "left", verticalAlign: "top" });
  return (
    <table
      className={css({
        w: "full",
        borderCollapse: "collapse",
        borderTop: "1px solid token(colors.line.default)",
        display: { base: "block", md: "table" },
      })}
    >
      <thead className={css({ srOnly: { base: true, md: false } })}>
        <tr className={css({ borderBottom: "1px solid token(colors.line.default)" })}>
          {columns.map((column, index) => (
            <th
              key={column}
              scope="col"
              className={cx(
                cell,
                css({
                  textStyle: "caption1",
                  textTransform: "uppercase",
                  color: "text.secondary",
                  py: "14",
                  pr: index < 2 ? "20" : "0",
                  w: index === 0 ? "170px" : "auto",
                }),
              )}
            >
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className={css({ display: { base: "block", md: "table-row-group" } })}>
        {rows.map(([name, first, second]) => (
          <tr
            key={name}
            className={css({
              borderBottom: "1px solid token(colors.line.default)",
              display: { base: "flex", md: "table-row" },
              flexDirection: "column",
              gap: "4",
              py: { base: "14", md: "0" },
            })}
          >
            <th
              scope="row"
              className={cx(
                cell,
                css({ textStyle: "headline", py: { md: "14" }, pr: { md: "20" }, w: { md: "170px" } }),
              )}
            >
              {name}
            </th>
            <td className={cx(cell, css({ textStyle: "subheadline", color: "text.secondary", py: { md: "14" }, pr: { md: "20" } }))}>
              {first}
            </td>
            <td className={cx(cell, css({ textStyle: "subheadline", color: "text.secondary", py: { md: "14" } }))}>
              {second}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
