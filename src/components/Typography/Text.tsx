import React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "../../utils/cn";
import type { FontWeight, TextAlign } from "./Heading";

/* ─── Types ───────────────────────────────────────────── */

export type TextVariant =
  | "body-lg"
  | "body-md"
  | "body-sm"
  | "caption"
  | "overline";

/* ─── Style maps ──────────────────────────────────────── */

const variantStyles: Record<TextVariant, string> = {
  "body-lg": "text-lg leading-relaxed",
  "body-md": "text-base leading-relaxed",
  "body-sm": "text-sm leading-normal",
  caption: "text-xs leading-normal",
  overline: "text-xs uppercase tracking-widest leading-normal",
};

const weightStyles: Record<FontWeight, string> = {
  light: "font-light",
  normal: "font-normal",
  medium: "font-medium",
  semibold: "font-semibold",
  bold: "font-bold",
};

const alignStyles: Record<TextAlign, string> = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
};

/* ─── Tag mapping ─────────────────────────────────────── */

const defaultTag: Record<TextVariant, "p" | "span"> = {
  "body-lg": "p",
  "body-md": "p",
  "body-sm": "p",
  caption: "span",
  overline: "span",
};

/* ─── Props ───────────────────────────────────────────── */

export interface TextProps extends React.HTMLAttributes<HTMLElement> {
  variant?: TextVariant;
  weight?: FontWeight;
  align?: TextAlign;
  truncate?: boolean;
  asChild?: boolean;
}

/* ─── Component ───────────────────────────────────────── */

const Text = React.forwardRef<HTMLElement, TextProps>(
  (
    {
      variant = "body-md",
      weight = "normal",
      align,
      truncate = false,
      asChild = false,
      className,
      ...rest
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : defaultTag[variant];

    return (
      <Comp
        ref={ref as React.Ref<HTMLParagraphElement>}
        className={cn(
          "font-body text-neutral-700",
          variantStyles[variant],
          weightStyles[weight],
          align && alignStyles[align],
          truncate && "truncate",
          className,
        )}
        {...rest}
      />
    );
  },
);

Text.displayName = "Text";
export { Text };
