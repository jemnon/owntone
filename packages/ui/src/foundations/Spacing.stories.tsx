import type { Meta, StoryObj } from "@storybook/react-vite";
import { controlSizes, radii, shadows, spacing } from "@owntone/panda-preset/tokens";
import { css } from "@owntone/styled-system/css";
import { mono, Page, Section } from "./DocBlocks";

const meta = { title: "Foundations/Spacing, radius & elevation" } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Space: Story = {
  render: () => (
    <Page
      title="Spacing"
      intro="A 4-point grid. Tokens are keyed by their px value: css({ gap: '16' }) is 16px (1rem)."
    >
      <Section title="Space">
        <div className={css({ display: "flex", flexDirection: "column", gap: "8" })}>
          {spacing
            .filter((value) => value > 0)
            .map((value) => (
              <div key={value} className={css({ display: "flex", alignItems: "center", gap: "16" })}>
                <span className={mono} style={{ width: 80 }}>
                  space/{value}
                </span>
                <span
                  className={css({ h: "12px", bg: "accent.default", borderRadius: "3px" })}
                  style={{ width: value * 3 }}
                />
                <span className={css({ textStyle: "footnote" })}>{value}</span>
              </div>
            ))}
        </div>
      </Section>
      <Section title="Control heights">
        <div className={css({ display: "flex", gap: "24", alignItems: "flex-end" })}>
          {Object.entries(controlSizes).map(([name, value]) => (
            <div key={name} className={css({ display: "flex", flexDirection: "column", gap: "8" })}>
              <span
                className={css({ w: "120px", bg: "accent.soft", border: "1px solid token(colors.accent.default)", borderRadius: "pill" })}
                style={{ height: value }}
              />
              <span className={mono}>
                control.{name} · {value}
              </span>
            </div>
          ))}
        </div>
      </Section>
    </Page>
  ),
};

export const Radius: Story = {
  render: () => (
    <Page
      title="Radius"
      intro="Liquid Glass shapes are concentric with the device corners: an inner radius equals the outer radius minus the inset."
    >
      <div className={css({ display: "flex", flexWrap: "wrap", gap: "24" })}>
        {Object.entries(radii).map(([name, value]) => (
          <div key={name} className={css({ display: "flex", flexDirection: "column", gap: "8", alignItems: "center" })}>
            <span
              className={css({ boxSize: "112px", bg: "accent.soft", border: "1px solid token(colors.accent.default)" })}
              style={{ borderRadius: Math.min(value, 56) }}
            />
            <span className={mono}>
              radius/{name} · {name === "pill" ? "pill" : value}
            </span>
          </div>
        ))}
      </div>
    </Page>
  ),
};

export const Elevation: Story = {
  render: () => (
    <Page
      title="Elevation"
      intro="Raised for content cards, Floating for sheets and toasts, Glass for Liquid Glass controls."
    >
      <div className={css({ display: "flex", flexWrap: "wrap", gap: "32" })}>
        {Object.entries(shadows).map(([name, value]) => (
          <div key={name} className={css({ display: "flex", flexDirection: "column", gap: "12" })}>
            <span
              className={css({ w: "180px", h: "120px", bg: "bg.raised", borderRadius: "lg" })}
              style={{ boxShadow: value }}
            />
            <span className={css({ textStyle: "headline" })}>{name}</span>
            <span className={mono} style={{ maxWidth: 220 }}>
              {value}
            </span>
          </div>
        ))}
      </div>
    </Page>
  ),
};
