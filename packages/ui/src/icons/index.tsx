import type { SVGProps } from "react";
import { token } from "@owntone/styled-system/tokens";

type IconProps = SVGProps<SVGSVGElement>;

/** Filled check in a circle (feedback/in-tune). Figma: icon/check. */
export function CheckCircleIcon(props: IconProps) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="12" style={{ fill: token.var("colors.feedback.inTune") }} />
      <path
        d="M7 12.5L10.2 15.7L17 9"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ stroke: token.var("colors.indigo.950") }}
      />
    </svg>
  );
}

/** SF Symbol "xmark" stand-in. Inherits currentColor. */
export function XMarkIcon(props: IconProps) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
      <path
        d="M5 5L15 15M15 5L5 15"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
