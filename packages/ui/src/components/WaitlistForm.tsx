import { useId, useRef, useState, type FormEvent } from "react";
import { css, cx } from "@owntone/styled-system/css";
import { button } from "@owntone/styled-system/recipes";
import { CheckCircleIcon } from "../icons";
import { TextField } from "./TextField";

export type WaitlistLayout = "inline" | "stacked" | "responsive";
export type WaitlistStatus = "idle" | "invalid" | "submitting" | "success" | "error";

export type WaitlistFormProps = {
  /** Called with a validated email. Reject (throw) to show the generic error message. */
  onJoin: (email: string) => Promise<void> | void;
  /**
   * `inline`: field and button on one row. `stacked`: full-width, one per row.
   * `responsive` (default): stacked on small screens, inline from the `md` breakpoint.
   */
  layout?: WaitlistLayout;
  /** For docs and tests: start in a given state. */
  defaultStatus?: WaitlistStatus;
  defaultEmail?: string;
  className?: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const isValidEmail = (value: string) => EMAIL_PATTERN.test(value.trim());

export const WAITLIST_COPY = {
  placeholder: "Your email address",
  label: "Email address",
  submit: "Join the waitlist",
  submitting: "Joining…",
  invalid: "Enter a full email address, like name@example.com.",
  error: "Something went wrong. Please try again in a moment.",
  successTitle: "You're on the list.",
  successBody: "We'll email you once, when Owntone is on the App Store.",
} as const;

const rowStyles = {
  inline: css({ flexDirection: "row", flexWrap: "wrap" }),
  stacked: css({ flexDirection: "column" }),
  responsive: css({ flexDirection: { base: "column", md: "row" }, flexWrap: { md: "wrap" } }),
};

const fieldRootStyles = {
  inline: css({ flex: "1 0 0", minW: "240px", w: "auto" }),
  stacked: css({ w: "full" }),
  responsive: css({ w: { base: "full", md: "auto" }, flex: { md: "1 0 0" }, minW: "240px" }),
};

const submitStyles = {
  inline: css({ flexShrink: 0 }),
  stacked: css({ w: "full" }),
  responsive: css({ w: { base: "full", md: "auto" } }),
};

const confirmationStyles = {
  inline: css({ borderRadius: "pill" }),
  stacked: css({ borderRadius: "24px", w: "full" }),
  responsive: css({ borderRadius: { base: "24px", md: "pill" }, w: { base: "full", md: "auto" } }),
};

/** owntone.app waitlist form (Figma: Owntone · Website › Web/Waitlist form). */
export function WaitlistForm({
  onJoin,
  layout = "responsive",
  defaultStatus = "idle",
  defaultEmail = "",
  className,
}: WaitlistFormProps) {
  const [email, setEmail] = useState(defaultEmail);
  const [status, setStatus] = useState<WaitlistStatus>(defaultStatus);
  const inputRef = useRef<HTMLInputElement>(null);
  const statusId = useId();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;
    const value = email.trim();
    if (!isValidEmail(value)) {
      setStatus("invalid");
      inputRef.current?.focus();
      return;
    }
    setStatus("submitting");
    try {
      await onJoin(value);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className={cx(
          css({
            display: "flex",
            alignItems: "center",
            gap: "14",
            px: "24",
            py: "16",
            bg: "bg.raised",
            border: "1.5px solid token(colors.feedback.inTune)",
          }),
          confirmationStyles[layout],
          className,
        )}
      >
        <CheckCircleIcon className={css({ flexShrink: 0 })} />
        <div className={css({ display: "flex", flexDirection: "column", gap: "2" })}>
          <p className={css({ textStyle: "headline", color: "text.primary" })}>
            {WAITLIST_COPY.successTitle}
          </p>
          <p className={css({ textStyle: "subheadline", color: "text.secondary" })}>
            {WAITLIST_COPY.successBody}
          </p>
        </div>
      </div>
    );
  }

  const invalid = status === "invalid";
  const message = invalid ? WAITLIST_COPY.invalid : status === "error" ? WAITLIST_COPY.error : null;

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className={cx(css({ display: "flex", flexDirection: "column", gap: "10", w: "full" }), className)}
    >
      <div className={cx(css({ display: "flex", gap: "12", alignItems: "center" }), rowStyles[layout])}>
        <TextField
          ref={inputRef}
          shape="pill"
          type="email"
          name="email"
          autoComplete="email"
          inputMode="email"
          required
          label={WAITLIST_COPY.label}
          hideLabel
          placeholder={WAITLIST_COPY.placeholder}
          value={email}
          invalid={invalid}
          aria-describedby={message ? statusId : undefined}
          onChange={(event) => {
            setEmail(event.target.value);
            if (status === "invalid" || status === "error") setStatus("idle");
          }}
          rootClassName={fieldRootStyles[layout]}
        />
        <button
          type="submit"
          disabled={status === "submitting"}
          className={cx(button({ variant: "prominent", size: "lg" }), submitStyles[layout])}
        >
          {status === "submitting" ? WAITLIST_COPY.submitting : WAITLIST_COPY.submit}
        </button>
      </div>
      <p
        id={statusId}
        aria-live="polite"
        className={css({ textStyle: "subheadline", color: "text.primary", _empty: { display: "none" } })}
      >
        {message}
      </p>
    </form>
  );
}
