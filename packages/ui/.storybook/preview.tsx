import type { Decorator, Preview } from "@storybook/react-vite";
import { css } from "@owntone/styled-system/css";
import "@fontsource-variable/unbounded";
import "@fontsource-variable/outfit";
import "@fontsource-variable/inter";
import "./storybook.css";

const withTheme: Decorator = (Story, context) => {
  const theme = context.globals.theme === "dark" ? "dark" : "light";
  return (
    <div
      data-theme={theme}
      className={css({
        bg: "bg.canvas",
        color: "text.primary",
        fontFamily: "body",
        minH: "100vh",
        p: "32",
      })}
    >
      <Story />
    </div>
  );
};

const preview: Preview = {
  tags: ["autodocs"],
  decorators: [withTheme],
  globalTypes: {
    theme: {
      description: "Color appearance",
      toolbar: {
        title: "Theme",
        icon: "mirror",
        items: [
          { value: "light", title: "Light (cream)" },
          { value: "dark", title: "Dark (night)" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: "light" },
  parameters: {
    layout: "fullscreen",
    controls: { expanded: true },
    a11y: { test: "error" },
    options: {
      storySort: { order: ["Introduction", "Foundations", "Components", "Website"] },
    },
  },
};

export default preview;
