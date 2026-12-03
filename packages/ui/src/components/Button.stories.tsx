import type { Meta, StoryObj } from "@storybook/react-vite";
import { css } from "@owntone/styled-system/css";
import { XMarkIcon } from "../icons";
import { Button } from "./Button";
import { IconButton } from "./IconButton";

const meta = {
  title: "Components/Button",
  component: Button,
  args: { children: "Start humming", variant: "prominent", size: "md" },
  argTypes: {
    variant: { control: "inline-radio", options: ["prominent", "glass", "plain", "tinted"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    fullWidth: { control: "boolean" },
    disabled: { control: "boolean" },
  },
  parameters: {
    docs: {
      description: {
        component:
          "Capsule buttons. **Prominent** is the one primary action per screen. **Glass** is for secondary actions. **Plain** is for low-emphasis actions in content. **Tinted** is the owntone.app header CTA on cream pages.",
      },
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

const grid = css({
  display: "grid",
  gridTemplateColumns: "repeat(3, max-content)",
  gap: "20",
  alignItems: "center",
});

export const Matrix: Story = {
  render: () => (
    <div className={css({ display: "flex", flexDirection: "column", gap: "32" })}>
      {(["prominent", "glass", "plain"] as const).map((variant) => (
        <div key={variant} className={css({ display: "flex", flexDirection: "column", gap: "12" })}>
          <h3 className={css({ textStyle: "caption2", textTransform: "uppercase", color: "text.secondary" })}>
            {variant}
          </h3>
          <div className={grid}>
            {(["sm", "md", "lg"] as const).map((size) => (
              <Button key={size} variant={variant} size={size}>
                Start humming
              </Button>
            ))}
            {(["sm", "md", "lg"] as const).map((size) => (
              <Button key={size} variant={variant} size={size} disabled>
                Start humming
              </Button>
            ))}
          </div>
        </div>
      ))}
    </div>
  ),
};

export const Tinted: Story = { args: { variant: "tinted", size: "sm", children: "Join the waitlist" } };

export const IconButtons: Story = {
  name: "Icon button",
  render: () => (
    <div className={css({ display: "flex", gap: "20", alignItems: "center" })}>
      <IconButton aria-label="Close" variant="glass" size="md">
        <XMarkIcon />
      </IconButton>
      <IconButton aria-label="Close" variant="glass" size="lg">
        <XMarkIcon />
      </IconButton>
      <IconButton aria-label="Close" variant="prominent" size="md">
        <XMarkIcon />
      </IconButton>
      <IconButton aria-label="Close" variant="prominent" size="lg">
        <XMarkIcon />
      </IconButton>
    </div>
  ),
};
