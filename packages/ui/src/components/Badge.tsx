import type { HTMLAttributes } from "react";
import { cx } from "@owntone/styled-system/css";
import { badge, type BadgeVariantProps } from "@owntone/styled-system/recipes";

export type BadgeKind = "count" | "new" | "pro";
export type BadgeProps = HTMLAttributes<HTMLSpanElement> & Omit<BadgeVariantProps, "kind"> & { kind?: BadgeKind };

const defaultLabel = { count: "", new: "NEW", pro: "PRO" } as const;

export function Badge({ kind = "count", className, children, ...props }: BadgeProps) {
  return (
    <span className={cx(badge({ kind }), className)} {...props}>
      {children ?? defaultLabel[kind]}
    </span>
  );
}
