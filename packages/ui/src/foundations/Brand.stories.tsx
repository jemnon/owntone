import type { Meta, StoryObj } from "@storybook/react-vite";
import { css } from "@owntone/styled-system/css";
import { Logo, type LogoTone } from "../components/Logo";
import { Page, Section } from "./DocBlocks";

const meta = { title: "Foundations/Brand" } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const tones: { tone: LogoTone; bg: string; label: string }[] = [
  { tone: "color-on-light", bg: "cream.50", label: "Color on light" },
  { tone: "mono-on-light", bg: "cream.50", label: "Mono on light" },
  { tone: "color-on-dark", bg: "indigo.950", label: "Color on dark" },
  { tone: "mono-on-dark", bg: "indigo.950", label: "Mono on dark" },
];

const tile = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "lg",
  border: "1px solid token(colors.line.default)",
  p: "40",
});

export const LogoSystem: Story = {
  name: "Logo",
  render: () => (
    <Page
      title="Owntone logo"
      intro="The Hum mark: eleven bars that swell and fade like one long breath out, with the horizon cut through them. Use the Logo component everywhere; never redraw the mark or retype the wordmark."
    >
      <Section title="Lockup">
        <div className={css({ display: "grid", gridTemplateColumns: { base: "1fr", md: "1fr 1fr" }, gap: "16" })}>
          {tones.map(({ tone, bg, label }) => (
            <figure key={tone} className={css({ display: "flex", flexDirection: "column", gap: "8" })}>
              <div className={tile} style={{ background: `var(--colors-${bg.replace(".", "-")})` }}>
                <Logo tone={tone} width={264} />
              </div>
              <figcaption className={css({ textStyle: "footnote", color: "text.secondary" })}>{label}</figcaption>
            </figure>
          ))}
        </div>
      </Section>
      <Section title="Mark and wordmark">
        <div className={css({ display: "flex", gap: "32", alignItems: "center", flexWrap: "wrap" })}>
          <Logo variant="mark" width={64} />
          <Logo variant="mark" width={24} />
          <Logo variant="wordmark" width={207} />
        </div>
      </Section>
      <Section title="Minimum sizes">
        <p className={css({ textStyle: "subheadline", color: "text.secondary", maxW: "prose" })}>
          Mark: 24 px wide. Lockup: 100 px wide. Clear space equals half the mark height on every side.
          Below the minimum sizes the cut horizon closes up.
        </p>
      </Section>
    </Page>
  ),
};
