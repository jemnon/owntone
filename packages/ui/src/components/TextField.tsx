import { useId, type InputHTMLAttributes, type Ref } from "react";
import { css, cx } from "@owntone/styled-system/css";
import { textField, type TextFieldVariantProps } from "@owntone/styled-system/recipes";

export type TextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "size"> &
  Omit<TextFieldVariantProps, "invalid"> & {
    label: string;
    /** Visually hide the label (it stays available to assistive tech). */
    hideLabel?: boolean;
    /** Helper text, or the error message when `invalid`. */
    message?: string;
    invalid?: boolean;
    ref?: Ref<HTMLInputElement>;
    rootClassName?: string;
  };

const visuallyHidden = css({ srOnly: true });

export function TextField({
  label,
  hideLabel,
  message,
  invalid = false,
  shape,
  id,
  className,
  rootClassName,
  ref,
  ...props
}: TextFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const messageId = `${inputId}-message`;
  const styles = textField({ shape, invalid });

  return (
    <div className={cx(styles.root, rootClassName)}>
      <label htmlFor={inputId} className={cx(styles.label, hideLabel && visuallyHidden)}>
        {label}
      </label>
      <input
        ref={ref}
        id={inputId}
        aria-invalid={invalid || undefined}
        aria-describedby={message ? messageId : undefined}
        className={cx(styles.input, className)}
        {...props}
      />
      {message && (
        <p id={messageId} className={styles.message}>
          {message}
        </p>
      )}
    </div>
  );
}
