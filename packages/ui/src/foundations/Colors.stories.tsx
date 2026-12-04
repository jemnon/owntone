import type { Meta, StoryObj } from "@storybook/react-vite";
import { primitives, semanticColors } from "@owntone/panda-preset/tokens";
import { css } from "@owntone/styled-system/css";
import { token, type Token } from "@owntone/styled-system/tokens";
import { mono, Page, Section, Swatch } from "./DocBlocks";

const meta = { title: "Foundations/Colors", parameters: { a11y: { test: "off" } } } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Primitives: Story = {
  render: () => (
    <Page
      title="Color · Primitives"
      intro="Raw palette. Design with the semantic tokens, never with these directly."
    >
      {Object.entries(primitives).map(([group, shades]) => (
        <Section key={group} title={group}>
          <div className={css({ display: "flex", flexWrap: "wrap", gap: "16" })}>
            {Object.entries(shades).map(([shade, value]) => (
              <Swatch
                key={shade}
                color={value}
                name={shade === "DEFAULT" ? group : `${group}.${shade}`}
                value={value}
              />
            ))}
          </div>
        </Section>
      ))}
    </Page>
  ),
};

function SemanticTable({ theme }: { theme: "light" | "dark" }) {
  return (
    <div
      data-theme={theme}
      className={css({
        flex: "1 1 420px",
        bg: "bg.canvas",
        color: "text.primary",
        border: "1px solid token(colors.line.default)",
        borderRadius: "lg",
        p: "32",
        display: "flex",
        flexDirection: "column",
        gap: "20",
      })}
    >
      <h2 className={css({ textStyle: "title2" })}>{theme === "light" ? "Light" : "Dark"}</h2>
      {Object.entries(semanticColors).map(([group, entries]) => (
        <div key={group} className={css({ display: "flex", flexDirection: "column", gap: "10" })}>
          <h3 className={css({ textStyle: "caption2", textTransform: "uppercase", color: "text.secondary" })}>
            {group}
          </h3>
          {Object.entries(entries).map(([name, value]) => {
            const path = name === "DEFAULT" ? group : `${group}.${name}`;
            return (
              <div key={name} className={css({ display: "flex", alignItems: "center", gap: "14" })}>
                <span
                  className={css({
                    boxSize: "36px",
                    flexShrink: 0,
                    borderRadius: "10px",
                    border: "1px solid token(colors.line.strong)",
                  })}
                  style={{ background: token.var(`colors.${path}` as Token) }}
                />
                <span className={css({ textStyle: "subheadline", flex: "1" })}>{path}</span>
                <span className={mono}>{value[theme]}</span>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}

export const Semantic: Story = {
  render: () => (
    <Page
      title="Color · Semantic tokens"
      intro="Every fill and stroke binds to these. Each token has a light and a dark value; set data-theme on any ancestor to switch."
    >
      <div className={css({ display: "flex", flexWrap: "wrap", gap: "24" })}>
        <SemanticTable theme="light" />
        <SemanticTable theme="dark" />
      </div>
    </Page>
  ),
};
