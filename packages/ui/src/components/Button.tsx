import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cx } from "@owntone/styled-system/css";
import { button, type ButtonVariantProps } from "@owntone/styled-system/recipes";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  ButtonVariantProps & {
    leadingIcon?: ReactNode;
  };

/**
 * Capsule button. Use `prominent` for the one primary action per screen, `glass` for
 * secondary actions and `plain` for low-emphasis actions in content.
 *
 * To style a link as a button, use the `button` recipe from `@owntone/styled-system/recipes`.
 */
export function Button({
  variant,
  size,
  fullWidth,
  leadingIcon,
  className,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button type={type} className={cx(button({ variant, size, fullWidth }), className)} {...props}>
      {leadingIcon}
      {children}
    </button>
  );
}
