import type { ButtonHTMLAttributes } from "react";
import { cx } from "@owntone/styled-system/css";
import { toggle } from "@owntone/styled-system/recipes";

export type ToggleProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> & {
  checked: boolean;
  onCheckedChange?: (checked: boolean) => void;
};

/** Switch tinted with the brand accent. Give it an accessible name via `aria-label` or a `<label>`. */
export function Toggle({ checked, onCheckedChange, className, onClick, ...props }: ToggleProps) {
  const styles = toggle();
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      data-checked={checked ? "" : undefined}
      className={cx(styles.root, className)}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) onCheckedChange?.(!checked);
      }}
      {...props}
    >
      <span aria-hidden="true" className={styles.knob} />
    </button>
  );
}
