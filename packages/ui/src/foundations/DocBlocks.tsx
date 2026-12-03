import type { ReactNode } from "react";
import { css } from "@owntone/styled-system/css";

/** Layout helpers for the foundation docs. Not exported from the package. */
export function Page({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <div className={css({ display: "flex", flexDirection: "column", gap: "40", maxW: "1200px" })}>
      <header className={css({ display: "flex", flexDirection: "column", gap: "12" })}>
        <h1 className={css({ textStyle: "largeTitle" })}>{title}</h1>
        <p className={css({ textStyle: "body", color: "text.secondary", maxW: "prose" })}>{intro}</p>
      </header>
      {children}
    </div>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className={css({ display: "flex", flexDirection: "column", gap: "16" })}>
      <h2 className={css({ textStyle: "caption2", textTransform: "uppercase", color: "text.secondary" })}>
        {title}
      </h2>
      {children}
    </section>
  );
}

export function Swatch({ color, name, value }: { color: string; name: string; value?: string }) {
  return (
    <div className={css({ display: "flex", flexDirection: "column", gap: "8", w: "128px" })}>
      <div
        className={css({ h: "80px", borderRadius: "16px", border: "1px solid token(colors.line.default)" })}
        style={{ background: color }}
      />
      <span className={css({ textStyle: "footnote" })}>{name}</span>
      {value && (
        <code className={css({ textStyle: "caption1", color: "text.secondary", fontFamily: "body" })}>
          {value}
        </code>
      )}
    </div>
  );
}

export const mono = css({
  fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
  fontSize: "13px",
  color: "text.secondary",
});
