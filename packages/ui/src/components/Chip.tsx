import type { ButtonHTMLAttributes } from "react";
import { css, cx } from "@owntone/styled-system/css";
import { chip } from "@owntone/styled-system/recipes";
import type { Token } from "@owntone/styled-system/tokens";
import { token } from "@owntone/styled-system/tokens";

export type ChipProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  selected?: boolean;
  /** Dot color. Recolor with a track/* token, e.g. `colors.track.breathe`. Pass `null` to hide. */
  dot?: Token | null;
};

const dotStyle = css({ boxSize: "10px", borderRadius: "pill", flexShrink: 0 });

export function Chip({
  selected = false,
  dot = "colors.track.breathe",
  className,
  children,
  type = "button",
  ...props
}: ChipProps) {
  return (
    <button type={type} aria-pressed={selected} className={cx(chip(), className)} {...props}>
      {dot && (
        <span aria-hidden="true" className={dotStyle} style={{ background: token.var(dot) }} />
      )}
      {children}
    </button>
  );
}
