import type { Meta, StoryObj } from "@storybook/react-vite";
import { css } from "@owntone/styled-system/css";
import { TextField } from "./TextField";

const meta = {
  title: "Components/Text field",
  component: TextField,
  args: { label: "Name", placeholder: "Jeri", message: "Add a name so we can greet you" },
  decorators: [(Story) => <div className={css({ maxW: "320px" })}><Story /></div>],
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Filled: Story = { args: { defaultValue: "Jeri" } };
export const Error: Story = { args: { defaultValue: "Jeri", invalid: true } };
export const Disabled: Story = { args: { disabled: true } };
export const Pill: Story = {
  name: "Pill (waitlist)",
  args: { shape: "pill", label: "Email address", hideLabel: true, placeholder: "Your email address", message: undefined },
};
