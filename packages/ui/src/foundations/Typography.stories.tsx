import type { Meta, StoryObj } from "@storybook/react-vite";
import { textStyles, webTextStyles } from "@owntone/panda-preset/tokens";
import { css } from "@owntone/styled-system/css";
import type { SystemStyleObject } from "@owntone/styled-system/types";

type TextStyleName = NonNullable<SystemStyleObject["textStyle"]>;
import { mono, Page, Section } from "./DocBlocks";

const meta = { title: "Foundations/Typography" } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

type Spec = { font: string; size: number; weight: number; lineHeight: number; tracking: number };

function Row({ name, spec, sample }: { name: string; spec: Spec; sample: string }) {
  const lh = spec.lineHeight < 4 ? `×${spec.lineHeight}` : `${spec.lineHeight}`;
  return (
    <div
      className={css({
        display: "grid",
        gridTemplateColumns: { base: "1fr", md: "260px 1fr" },
        gap: "16",
        alignItems: "baseline",
        py: "16",
        borderBottom: "1px solid token(colors.line.default)",
      })}
    >
      <div className={css({ display: "flex", flexDirection: "column", gap: "4" })}>
        <span className={css({ textStyle: "headline" })}>{name}</span>
        <span className={mono}>
          {spec.font} · {spec.size}/{lh} · {spec.weight} · {spec.tracking}%
        </span>
      </div>
      <p className={css({ textStyle: name as TextStyleName, overflowWrap: "anywhere" })}>{sample}</p>
    </div>
  );
}

export const AppScale: Story = {
  name: "App scale",
  render: () => (
    <Page
      title="Typography"
      intro="Unbounded for display and titles, Outfit for reading. Inter stands in for SF Pro on system chrome. Use the textStyle prop: css({ textStyle: 'title2' })."
    >
      <Section title="Text styles">
        <div>
          {Object.entries(textStyles).map(([name, spec]) => (
            <Row key={name} name={name} spec={spec} sample="Hum it out" />
          ))}
        </div>
      </Section>
    </Page>
  ),
};

export const WebScale: Story = {
  name: "Web scale",
  render: () => (
    <Page title="Web typography" intro="Additional styles used on owntone.app.">
      <Section title="Text styles">
        <div>
          {Object.entries(webTextStyles).map(([name, spec]) => (
            <Row key={name} name={name} spec={spec} sample="Hum your way to calm." />
          ))}
        </div>
      </Section>
    </Page>
  ),
};
