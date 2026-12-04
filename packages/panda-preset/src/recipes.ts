import { defineRecipe, defineSlotRecipe } from "@pandacss/dev";

const pressable = {
  cursor: "pointer",
  userSelect: "none",
  transitionProperty: "background-color, color, box-shadow, opacity, filter",
  transitionDuration: "fast",
  transitionTimingFunction: "standard",
  _disabled: { opacity: 0.4, cursor: "not-allowed", pointerEvents: "none" },
} as const;

/** Capsule button. Prominent = the one primary action per screen; Glass = secondary; Plain = low emphasis. */
export const button = defineRecipe({
  className: "button",
  description: "Capsule button (Figma: Components › Button)",
  jsx: ["Button"],
  base: {
    ...pressable,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8",
    flexShrink: 0,
    borderRadius: "pill",
    border: "none",
    fontFamily: "body",
    whiteSpace: "nowrap",
    textDecoration: "none",
    "& svg": { flexShrink: 0 },
  },
  variants: {
    variant: {
      prominent: {
        bg: "accent.default",
        color: "text.onAccent",
        boxShadow: "control",
        _hover: { filter: "brightness(0.96)" },
        _pressed: { bg: "accent.pressed", filter: "none" },
      },
      glass: {
        bg: "glass.fill",
        color: "text.primary",
        boxShadow: "control",
        backdropFilter: "blur(token(blurs.glass)) saturate(180%)",
        _hover: { bg: "glass.stroke" },
        _pressed: { bg: "glass.stroke" },
      },
      plain: {
        bg: "transparent",
        color: "text.accent",
        _hover: { bg: "accent.soft" },
        _pressed: { bg: "accent.soft" },
      },
      /** owntone.app header CTA on cream pages: accent at 20%. */
      tinted: {
        bg: "color-mix(in srgb, token(colors.accent.default) 20%, transparent)",
        color: "text.onAccent",
        boxShadow: "control",
        _dark: { color: "text.primary" },
        _hover: { bg: "color-mix(in srgb, token(colors.accent.default) 30%, transparent)" },
        _pressed: { bg: "color-mix(in srgb, token(colors.accent.default) 40%, transparent)" },
      },
    },
    size: {
      sm: { h: "control.sm", px: "16", textStyle: "subheadline", "& svg": { boxSize: "16px" } },
      md: { h: "control.md", px: "24", textStyle: "headline", "& svg": { boxSize: "20px" } },
      lg: { h: "control.lg", px: "32", textStyle: "headline", "& svg": { boxSize: "20px" } },
    },
    fullWidth: {
      true: { w: "full" },
    },
  },
  defaultVariants: { variant: "prominent", size: "md" },
});

export const iconButton = defineRecipe({
  className: "icon-button",
  description: "Circular icon button (Figma: Components › Icon button)",
  jsx: ["IconButton"],
  base: {
    ...pressable,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    borderRadius: "pill",
    border: "none",
    boxShadow: "control",
    color: "text.primary",
  },
  variants: {
    variant: {
      glass: {
        bg: "glass.fill",
        backdropFilter: "blur(token(blurs.glass)) saturate(180%)",
        _hover: { bg: "glass.stroke" },
        _pressed: { bg: "glass.stroke" },
      },
      prominent: {
        bg: "accent.default",
        color: "text.onAccent",
        _hover: { filter: "brightness(0.96)" },
        _pressed: { bg: "accent.pressed", filter: "none" },
      },
    },
    size: {
      md: { boxSize: "control.md", "& svg": { boxSize: "20px" } },
      lg: { boxSize: "control.lg", "& svg": { boxSize: "22px" } },
    },
  },
  defaultVariants: { variant: "glass", size: "md" },
});

export const textField = defineSlotRecipe({
  className: "text-field",
  description: "Opaque content-layer input (Figma: Components › Text field, Web/Waitlist form)",
  jsx: ["TextField"],
  slots: ["root", "label", "input", "message"],
  base: {
    root: { display: "flex", flexDirection: "column", gap: "6", w: "full" },
    label: { textStyle: "footnote", color: "text.secondary" },
    input: {
      w: "full",
      minW: "0",
      bg: "bg.raised",
      color: "text.primary",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "line.strong",
      outline: "none",
      transitionProperty: "border-color, box-shadow",
      transitionDuration: "fast",
      _placeholder: { color: "text.tertiary", opacity: 1 },
      _focusVisible: {
        outline: "none",
        borderColor: "accent.default",
        boxShadow: "inset 0 0 0 1px token(colors.accent.default)",
      },
      _invalid: {
        borderColor: "status.error",
        boxShadow: "inset 0 0 0 1px token(colors.status.error)",
      },
      _disabled: { opacity: 0.4, cursor: "not-allowed" },
    },
    message: { textStyle: "footnote", color: "text.secondary" },
  },
  variants: {
    shape: {
      rounded: {
        input: { h: "52px", px: "16", borderRadius: "md", textStyle: "body" },
      },
      /** Waitlist email field on owntone.app. */
      pill: {
        input: {
          h: "56px",
          paddingInline: "22px",
          borderRadius: "pill",
          textStyle: "callout",
          _placeholder: { color: "text.secondary" },
          _invalid: {
            borderColor: "feedback.off",
            boxShadow: "inset 0 0 0 1px token(colors.feedback.off)",
          },
        },
        message: { textStyle: "subheadline", color: "text.primary" },
      },
    },
    invalid: {
      true: { message: { color: "status.error" } },
    },
  },
  compoundVariants: [{ shape: "pill", invalid: true, css: { message: { color: "text.primary" } } }],
  defaultVariants: { shape: "rounded" },
});

export const chip = defineRecipe({
  className: "chip",
  description: "Filter / mood chip (Figma: Components › Chip)",
  jsx: ["Chip"],
  base: {
    ...pressable,
    display: "inline-flex",
    alignItems: "center",
    gap: "8",
    h: "36px",
    pl: "14",
    pr: "16",
    borderRadius: "pill",
    bg: "bg.raised",
    color: "text.primary",
    textStyle: "callout",
    border: "1px solid token(colors.line.default)",
    "&:is([aria-pressed=true], [data-selected])": {
      bg: "accent.soft",
      borderColor: "accent.default",
      boxShadow: "inset 0 0 0 0.5px token(colors.accent.default)",
    },
  },
});

export const badge = defineRecipe({
  className: "badge",
  description: "Count / status badge (Figma: Components › Badge)",
  jsx: ["Badge"],
  base: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    h: "20px",
    minW: "20px",
    borderRadius: "pill",
    textStyle: "caption2",
    color: "indigo.950",
  },
  variants: {
    kind: {
      count: { bg: "accent.default", px: "4" },
      new: { bg: "feedback.inTune", px: "8" },
      pro: { bg: "reward.gold", px: "8" },
    },
  },
  defaultVariants: { kind: "count" },
});

export const toggle = defineSlotRecipe({
  className: "toggle",
  description: "Switch tinted with the brand accent (Figma: Components › Toggle)",
  jsx: ["Toggle"],
  slots: ["root", "knob"],
  base: {
    root: {
      ...pressable,
      position: "relative",
      flexShrink: 0,
      w: "64px",
      h: "28px",
      p: "0",
      border: "none",
      borderRadius: "pill",
      bg: "line.strong",
      _checked: { bg: "accent.default" },
    },
    knob: {
      position: "absolute",
      top: "2px",
      left: "2px",
      w: "38px",
      h: "24px",
      borderRadius: "12px",
      bg: "white",
      boxShadow: "knob",
      transition: "left token(durations.normal) token(easings.standard)",
      "[data-checked] > &, [aria-checked=true] > &": { left: "24px" },
    },
  },
});

export const progressBar = defineSlotRecipe({
  className: "progress-bar",
  description: "Goal progress (Figma: Gamification › Progress bar)",
  jsx: ["ProgressBar"],
  slots: ["track", "fill"],
  base: {
    track: {
      position: "relative",
      overflow: "hidden",
      h: "8px",
      w: "full",
      borderRadius: "pill",
      bg: "line.default",
    },
    fill: {
      h: "full",
      borderRadius: "4px",
      bg: "reward.gold",
      transition: "width token(durations.normal) token(easings.standard)",
    },
  },
});

export const card = defineRecipe({
  className: "card",
  description: "Opaque content surface. Content never uses Liquid Glass.",
  jsx: ["Card"],
  base: {
    bg: "bg.raised",
    color: "text.primary",
    border: "1px solid token(colors.line.default)",
  },
  variants: {
    radius: {
      lg: { borderRadius: "lg" },
      xl: { borderRadius: "xl" },
    },
    padding: {
      md: { paddingInline: "22px", py: "24" },
      lg: { paddingInline: "36px", py: "32" },
    },
    elevated: {
      true: { boxShadow: "raised" },
    },
  },
  defaultVariants: { radius: "lg", padding: "md" },
});

export const pill = defineRecipe({
  className: "pill",
  description: "Outlined status pill, e.g. 'Coming soon' on owntone.app",
  jsx: ["Pill"],
  base: {
    display: "inline-flex",
    alignItems: "center",
    border: "1px solid token(colors.line.default)",
    borderRadius: "pill",
    color: "text.secondary",
    whiteSpace: "nowrap",
  },
  variants: {
    size: {
      sm: { gap: "8", px: "14", py: "6", textStyle: "footnote" },
      md: { gap: "10", px: "16", py: "8", textStyle: "subheadline" },
    },
  },
  defaultVariants: { size: "md" },
});

export const recipes = { button, iconButton, chip, badge, card, pill };
export const slotRecipes = { textField, toggle, progressBar };
