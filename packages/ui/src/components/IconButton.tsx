import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cx } from "@owntone/styled-system/css";
import { iconButton, type IconButtonVariantProps } from "@owntone/styled-system/recipes";

export type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  IconButtonVariantProps & {
    /** Required: icon buttons have no visible text. */
    "aria-label": string;
    children: ReactNode;
  };

export function IconButton({ variant, size, className, type = "button", ...props }: IconButtonProps) {
  return <button type={type} className={cx(iconButton({ variant, size }), className)} {...props} />;
}
