import type { SVGProps } from "react";
import { css, cx } from "@owntone/styled-system/css";
import { token } from "@owntone/styled-system/tokens";
import { MARK_PATHS, MARK_VIEWBOX, WORDMARK_PATHS, WORDMARK_VIEWBOX } from "./logo-paths";

/**
 * - `auto`: follows the surrounding theme (Orange 600 / ink on light, Orange 500 / cream on dark)
 * - `color-on-light`, `color-on-dark`, `mono-on-light`, `mono-on-dark`: fixed Figma variants
 */
export type LogoTone = "auto" | "color-on-light" | "color-on-dark" | "mono-on-light" | "mono-on-dark";
export type LogoVariant = "lockup" | "mark" | "wordmark";

const toneColors: Record<LogoTone, { mark: string; wordmark: string }> = {
  auto: { mark: token.var("colors.brand.mark"), wordmark: token.var("colors.brand.wordmark") },
  "color-on-light": {
    mark: token.var("colors.orange.600"),
    wordmark: token.var("colors.indigo.950"),
  },
  "color-on-dark": { mark: token.var("colors.orange.500"), wordmark: token.var("colors.cream.50") },
  "mono-on-light": {
    mark: token.var("colors.indigo.950"),
    wordmark: token.var("colors.indigo.950"),
  },
  "mono-on-dark": { mark: token.var("colors.cream.50"), wordmark: token.var("colors.cream.50") },
};

// Lockup geometry from Figma: 6:1 box; wordmark inset 21.59% left, 5.6% top.
const LOCKUP_VIEWBOX = "0 0 192 32";
const WORDMARK_OFFSET = "translate(41.454 1.792)";

export type LogoProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  variant?: LogoVariant;
  tone?: LogoTone;
  /** Accessible name. Pass an empty string when the logo is decorative. */
  title?: string;
};

export function Logo({
  variant = "lockup",
  tone = "auto",
  title = "Owntone",
  className,
  ...props
}: LogoProps) {
  const colors = toneColors[tone];
  const viewBox =
    variant === "mark" ? MARK_VIEWBOX : variant === "wordmark" ? WORDMARK_VIEWBOX : LOCKUP_VIEWBOX;

  const mark = MARK_PATHS.map((d) => <path key={d} d={d} style={{ fill: colors.mark }} />);
  const wordmark = WORDMARK_PATHS.map((d) => (
    <path key={d} d={d} style={{ fill: colors.wordmark }} />
  ));

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={viewBox}
      fill="none"
      role={title ? "img" : undefined}
      aria-label={title || undefined}
      aria-hidden={title ? undefined : true}
      className={cx(css({ display: "block", h: "auto", flexShrink: 0 }), className)}
      {...props}
    >
      {variant === "mark" && mark}
      {variant === "wordmark" && wordmark}
      {variant === "lockup" && (
        <>
          {mark}
          <g transform={WORDMARK_OFFSET}>{wordmark}</g>
        </>
      )}
    </svg>
  );
}
