import type { HTMLAttributes } from "react";
import { css, cx } from "@owntone/styled-system/css";
import { pill, type PillVariantProps } from "@owntone/styled-system/recipes";

export type PillProps = HTMLAttributes<HTMLSpanElement> &
  PillVariantProps & {
    /** Show the accent status dot. */
    dot?: boolean;
  };

const dotStyle = css({
  borderRadius: "pill",
  bg: "accent.default",
  flexShrink: 0,
  boxSize: "8px",
});
const dotSmall = css({ boxSize: "7px" });

export function Pill({ size, dot = true, className, children, ...props }: PillProps) {
  return (
    <span className={cx(pill({ size }), className)} {...props}>
      {dot && <span aria-hidden="true" className={cx(dotStyle, size === "sm" && dotSmall)} />}
      {children}
    </span>
  );
}
