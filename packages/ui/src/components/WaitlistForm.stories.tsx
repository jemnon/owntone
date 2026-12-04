import type { Meta, StoryObj } from "@storybook/react-vite";
import { css } from "@owntone/styled-system/css";
import { WaitlistForm } from "./WaitlistForm";

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

const meta = {
  title: "Website/Waitlist form",
  component: WaitlistForm,
  args: { onJoin: () => wait(600), layout: "inline" },
  argTypes: {
    layout: { control: "inline-radio", options: ["inline", "stacked", "responsive"] },
    defaultStatus: { control: "select", options: ["idle", "invalid", "success", "error"] },
  },
  globals: { theme: "dark" },
  decorators: [
    (Story, { args }) => (
      <div className={css({ maxW: args.layout === "stacked" ? "350px" : "560px" })}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component:
          "owntone.app waitlist form. Default, Error (invalid email) and Success (replaces the form after submit). Try submitting an incomplete address.",
      },
    },
  },
} satisfies Meta<typeof WaitlistForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Inline: Story = {};
export const InlineError: Story = { args: { defaultStatus: "invalid", defaultEmail: "jeri@" } };
export const InlineSuccess: Story = { args: { defaultStatus: "success" } };
export const Stacked: Story = { args: { layout: "stacked" } };
export const StackedError: Story = {
  args: { layout: "stacked", defaultStatus: "invalid", defaultEmail: "jeri@" },
};
export const StackedSuccess: Story = { args: { layout: "stacked", defaultStatus: "success" } };
export const NetworkError: Story = {
  args: {
    defaultEmail: "name@example.com",
    onJoin: async () => {
      await wait(400);
      throw new Error("Network error");
    },
  },
};
