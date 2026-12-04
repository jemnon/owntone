import type { Meta, StoryObj } from "@storybook/react-vite";
import { Logo } from "./Logo";

const meta = {
  title: "Components/Logo",
  component: Logo,
  args: { variant: "lockup", tone: "auto", width: 192 },
  argTypes: {
    variant: { control: "inline-radio", options: ["lockup", "mark", "wordmark"] },
    tone: {
      control: "select",
      options: ["auto", "color-on-light", "color-on-dark", "mono-on-light", "mono-on-dark"],
    },
  },
} satisfies Meta<typeof Logo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Mark: Story = { args: { variant: "mark", width: 64 } };
