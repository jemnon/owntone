import { css } from "@owntone/styled-system/css";
import horizonTop from "@/assets/horizon-top.svg";
import horizonReflection from "@/assets/horizon-reflection.svg";
import horizonTopMobile from "@/assets/horizon-top-mobile.svg";
import horizonReflectionMobile from "@/assets/horizon-reflection-mobile.svg";

const frame = css({ position: "relative", w: "full", overflow: "hidden", pointerEvents: "none" });
const layer = css({ position: "absolute", display: "block", maxW: "none" });

/**
 * Decorative "hum horizon": the logo's bars swelling across the page, with a faint reflection
 * under the horizon cut. Geometry is proportional to the Figma frames (1440 × 400, 390 × 220).
 */
export function HumHorizon() {
  return (
    <div aria-hidden="true" className={css({ w: "full" })}>
      <div className={css({ display: { base: "none", md: "block" } })}>
        <div className={frame} style={{ aspectRatio: "1440 / 400" }}>
          <img src={horizonTop} alt="" className={layer} style={{ inset: "5% 0.4% 20% 0.4%" }} />
          <img
            src={horizonReflection}
            alt=""
            className={layer}
            style={{ inset: "85% 0.4% -26.25% 0.4%" }}
          />
        </div>
      </div>
      <div className={css({ display: { base: "block", md: "none" } })}>
        <div className={frame} style={{ aspectRatio: "390 / 220" }}>
          <img
            src={horizonTopMobile}
            alt=""
            className={layer}
            style={{ inset: "6.36% 1.1% 25.45% 1.1%" }}
          />
          <img
            src={horizonReflectionMobile}
            alt=""
            className={layer}
            style={{ inset: "80% 1.1% -17.73% 1.1%" }}
          />
        </div>
      </div>
    </div>
  );
}
