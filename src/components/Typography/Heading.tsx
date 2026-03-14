import React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "../../utils/cn";

/* ─── Types ───────────────────────────────────────────── */

export type HeadingLevel = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
export type FontWeight =
  | "light"
  | "normal"
  | "medium"
  | "semibold"
  | "bold";
export type TextAlign = "left" | "center" | "right";

/* ─── Style maps ──────────────────────────────────────── */

const levelStyles: Record<HeadingLevel, string> = {
  h1: "text-4xl leading-tight tracking-tight",
  h2: "text-3xl leading-tight tracking-tight",
  h3: "text-2xl leading-snug",
  h4: "text-xl leading-snug",
  h5: "text-lg leading-normal",
  h6: "text-base leading-normal",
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

/* ─── Props ───────────────────────────────────────────── */

export interface HeadingProps
  extends React.HTMLAttributes<HTMLHeadingElement> {
  /** Semantic level — determines the rendered tag and default styles */
  level?: HeadingLevel;
  weight?: FontWeight;
  align?: TextAlign;
  /** Truncate text with ellipsis */
  truncate?: boolean;
  /** Render as child element (Radix Slot pattern) */
  asChild?: boolean;
}

/* ─── Component ───────────────────────────────────────── */

const Heading = React.forwardRef<HTMLHeadingElement, HeadingProps>(
  (
    {
      level = "h2",
      weight = "bold",
      align,
      truncate = false,
      asChild = false,
      className,
      ...rest
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : level;

    return (
      <Comp
        ref={ref}
        className={cn(
          "font-display text-neutral-900",
          levelStyles[level],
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

Heading.displayName = "Heading";
export { Heading };
