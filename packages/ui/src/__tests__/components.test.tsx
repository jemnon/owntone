import { useState } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Badge, Button, Chip, Logo, ProgressBar, TextField, Toggle } from "../index";

describe("Button", () => {
  it("defaults to type=button and applies recipe classes", () => {
    render(<Button variant="glass" size="lg">Start humming</Button>);
    const button = screen.getByRole("button", { name: "Start humming" });
    expect(button).toHaveAttribute("type", "button");
    expect(button.className).toMatch(/button--variant_glass/);
    expect(button.className).toMatch(/button--size_lg/);
  });
});

describe("TextField", () => {
  it("associates the label and message with the input", () => {
    render(<TextField label="Name" message="Add a name so we can greet you" invalid />);
    const input = screen.getByRole("textbox", { name: "Name" });
    expect(input).toHaveAccessibleDescription("Add a name so we can greet you");
    expect(input).toHaveAttribute("aria-invalid", "true");
  });
});

function ToggleHarness() {
  const [checked, setChecked] = useState(false);
  return <Toggle checked={checked} onCheckedChange={setChecked} aria-label="Daily reminder" />;
}

describe("Toggle", () => {
  it("toggles aria-checked when clicked", async () => {
    const user = userEvent.setup();
    render(<ToggleHarness />);
    const toggle = screen.getByRole("switch", { name: "Daily reminder" });
    expect(toggle).not.toBeChecked();
    await user.click(toggle);
    expect(toggle).toBeChecked();
  });
});

describe("Chip", () => {
  it("exposes its selected state", () => {
    render(<Chip selected>Calm</Chip>);
    expect(screen.getByRole("button", { name: "Calm" })).toHaveAttribute("aria-pressed", "true");
  });
});

describe("ProgressBar", () => {
  it("clamps the value", () => {
    render(<ProgressBar value={140} label="Goal" />);
    expect(screen.getByRole("progressbar", { name: "Goal" })).toHaveAttribute("aria-valuenow", "100");
  });
});

describe("Badge", () => {
  it("uses the default label for its kind", () => {
    render(<Badge kind="pro" />);
    expect(screen.getByText("PRO")).toBeInTheDocument();
  });
});

describe("Logo", () => {
  it("is an accessible image by default", () => {
    render(<Logo />);
    expect(screen.getByRole("img", { name: "Owntone" })).toBeInTheDocument();
  });

  it("is hidden from assistive tech when decorative", () => {
    const { container } = render(<Logo title="" />);
    expect(container.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  });
});
