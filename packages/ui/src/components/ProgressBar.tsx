import type { HTMLAttributes } from "react";
import { cx } from "@owntone/styled-system/css";
import { progressBar } from "@owntone/styled-system/recipes";

export type ProgressBarProps = HTMLAttributes<HTMLDivElement> & {
  /** 0–100 */
  value: number;
  label?: string;
};

/** Goal progress. Gold is reserved for rewards. */
export function ProgressBar({ value, label = "Progress", className, ...props }: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value));
  const styles = progressBar();
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={clamped}
      className={cx(styles.track, className)}
      {...props}
    >
      <div className={styles.fill} style={{ width: `${clamped}%` }} />
    </div>
  );
}
