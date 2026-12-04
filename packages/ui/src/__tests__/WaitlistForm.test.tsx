import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { isValidEmail, WAITLIST_COPY, WaitlistForm } from "../components/WaitlistForm";

describe("isValidEmail", () => {
  it.each(["name@example.com", " name@example.co.uk ", "a.b+c@d.io"])("accepts %s", (value) => {
    expect(isValidEmail(value)).toBe(true);
  });
  it.each(["", "jeri@", "jeri@example", "@example.com", "name @example.com"])("rejects %j", (value) => {
    expect(isValidEmail(value)).toBe(false);
  });
});

const field = () => screen.getByRole("textbox", { name: WAITLIST_COPY.label });
const submit = () => screen.getByRole("button", { name: WAITLIST_COPY.submit });

describe("WaitlistForm", () => {
  it("blocks invalid emails and explains why", async () => {
    const onJoin = jest.fn();
    const user = userEvent.setup();
    render(<WaitlistForm onJoin={onJoin} />);

    await user.type(field(), "jeri@");
    await user.click(submit());

    expect(onJoin).not.toHaveBeenCalled();
    expect(field()).toHaveAttribute("aria-invalid", "true");
    expect(field()).toHaveAccessibleDescription(WAITLIST_COPY.invalid);
    expect(field()).toHaveFocus();
  });

  it("clears the error as soon as the user edits the email", async () => {
    const user = userEvent.setup();
    render(<WaitlistForm onJoin={jest.fn()} defaultStatus="invalid" defaultEmail="jeri@" />);
    await user.type(field(), "x");
    expect(field()).not.toHaveAttribute("aria-invalid");
    expect(screen.queryByText(WAITLIST_COPY.invalid)).not.toBeInTheDocument();
  });

  it("submits a trimmed email and shows the confirmation", async () => {
    const onJoin = jest.fn().mockResolvedValue(undefined);
    const user = userEvent.setup();
    render(<WaitlistForm onJoin={onJoin} />);

    await user.type(field(), "  name@example.com ");
    await user.click(submit());

    expect(onJoin).toHaveBeenCalledWith("name@example.com");
    expect(await screen.findByRole("status")).toHaveTextContent(WAITLIST_COPY.successTitle);
  });

  it("shows a retryable error when joining fails", async () => {
    const onJoin = jest.fn().mockRejectedValue(new Error("offline"));
    const user = userEvent.setup();
    render(<WaitlistForm onJoin={onJoin} />);

    await user.type(field(), "name@example.com");
    await user.click(submit());

    expect(await screen.findByText(WAITLIST_COPY.error)).toBeInTheDocument();
    expect(submit()).toBeEnabled();
  });
});
