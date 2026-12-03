import type { HTMLAttributes } from "react";
import { cx } from "@owntone/styled-system/css";
import { card, type CardVariantProps } from "@owntone/styled-system/recipes";

export type CardProps = HTMLAttributes<HTMLElement> &
  CardVariantProps & {
    as?: "div" | "section" | "article" | "aside";
  };

/** Opaque, on-brand content surface. Content never uses Liquid Glass. */
export function Card({ as: Tag = "div", radius, padding, elevated, className, ...props }: CardProps) {
  return <Tag className={cx(card({ radius, padding, elevated }), className)} {...props} />;
}
