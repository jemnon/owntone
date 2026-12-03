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
 *
 * Images get explicit width/height rather than `inset`: an absolutely positioned <img> keeps its
 * intrinsic width instead of stretching between left/right, so it would only be centered at 1440px.
 */
export function HumHorizon() {
  return (
    <div aria-hidden="true" className={css({ w: "full" })}>
      <div className={css({ display: { base: "none", md: "block" } })}>
        <div className={frame} style={{ aspectRatio: "1440 / 400" }}>
          <img src={horizonTop} alt="" className={layer} style={{ left: "0.4%", top: "5%", width: "99.2%", height: "75%" }} />
          <img
            src={horizonReflection}
            alt=""
            className={layer}
            style={{ left: "0.4%", top: "85%", width: "99.2%", height: "41.25%" }}
          />
        </div>
      </div>
      <div className={css({ display: { base: "block", md: "none" } })}>
        <div className={frame} style={{ aspectRatio: "390 / 220" }}>
          <img
            src={horizonTopMobile}
            alt=""
            className={layer}
            style={{ left: "1.1%", top: "6.36%", width: "97.8%", height: "68.19%" }}
          />
          <img
            src={horizonReflectionMobile}
            alt=""
            className={layer}
            style={{ left: "1.1%", top: "80%", width: "97.8%", height: "37.73%" }}
          />
        </div>
      </div>
    </div>
  );
}
