import type { Meta, StoryObj } from "@storybook/react-vite";
import { css } from "@owntone/styled-system/css";
import { Card } from "./Card";
import { Pill } from "./Pill";

const meta = { title: "Components/Surfaces" } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Cards: Story = {
  name: "Card",
  render: () => (
    <div className={css({ display: "flex", gap: "24", flexWrap: "wrap", alignItems: "flex-start" })}>
      <Card className={css({ w: "361px" })}>
        <p className={css({ textStyle: "headline" })}>Morning hum</p>
        <p className={css({ textStyle: "subheadline", color: "text.secondary" })}>5 min · Hum</p>
      </Card>
      <Card radius="xl" padding="lg" className={css({ w: "420px" })}>
        <p className={css({ textStyle: "title3" })}>The short version</p>
        <p className={css({ textStyle: "body", mt: "14" })}>Your voice stays on your iPhone.</p>
      </Card>
      <Card elevated className={css({ w: "240px" })}>
        <p className={css({ textStyle: "headline" })}>Elevated</p>
      </Card>
    </div>
  ),
};

export const Pills: Story = {
  name: "Pill",
  render: () => (
    <div className={css({ display: "flex", gap: "16", alignItems: "center", flexWrap: "wrap" })}>
      <Pill>Coming soon to iPhone and Apple Watch</Pill>
      <Pill size="sm">Coming soon to iPhone and Apple Watch</Pill>
      <Pill dot={false}>No dot</Pill>
    </div>
  ),
};
