import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { css } from "@owntone/styled-system/css";
import { Badge } from "./Badge";
import { Chip } from "./Chip";
import { ProgressBar } from "./ProgressBar";
import { Toggle } from "./Toggle";

const meta = { title: "Components/Controls" } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const row = css({ display: "flex", gap: "16", alignItems: "center", flexWrap: "wrap" });

function ChipGroup() {
  const [selected, setSelected] = useState("Calm");
  const options = [
    { label: "Calm", dot: "colors.track.breathe" },
    { label: "Focus", dot: "colors.track.hum" },
    { label: "Sing", dot: "colors.track.sing" },
    { label: "Sleep", dot: "colors.track.sleep" },
  ] as const;
  return (
    <div className={row} role="group" aria-label="Mood">
      {options.map((option) => (
        <Chip
          key={option.label}
          dot={option.dot}
          selected={selected === option.label}
          onClick={() => setSelected(option.label)}
        >
          {option.label}
        </Chip>
      ))}
    </div>
  );
}

export const Chips: Story = { render: () => <ChipGroup /> };

function ToggleDemo() {
  const [on, setOn] = useState(true);
  return (
    <div className={row}>
      <Toggle checked={on} onCheckedChange={setOn} aria-label="Daily reminder" />
      <Toggle checked={false} aria-label="Off example" />
      <span className={css({ textStyle: "body" })}>Daily reminder: {on ? "on" : "off"}</span>
    </div>
  );
}

export const Toggles: Story = { name: "Toggle", render: () => <ToggleDemo /> };

export const Badges: Story = {
  name: "Badge",
  render: () => (
    <div className={row}>
      <Badge kind="count">3</Badge>
      <Badge kind="new" />
      <Badge kind="pro" />
    </div>
  ),
};

export const Progress: Story = {
  name: "Progress bar",
  render: () => (
    <div className={css({ display: "flex", flexDirection: "column", gap: "12", w: "240px" })}>
      {[0, 25, 50, 75, 100].map((value) => (
        <ProgressBar key={value} value={value} label={`Goal ${value}%`} />
      ))}
    </div>
  ),
};
