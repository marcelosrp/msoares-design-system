import React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "../../utils/cn";
import type { ComponentSize } from "../../types/shared";

/* ─── Size map ────────────────────────────────────────── */

const sizeStyles: Record<ComponentSize, string> = {
  xs: "h-3 w-3",
  sm: "h-4 w-4",
  md: "h-5 w-5",
  lg: "h-6 w-6",
  xl: "h-8 w-8",
};

/* ─── Props ───────────────────────────────────────────── */

export interface IconProps extends React.HTMLAttributes<HTMLSpanElement> {
  size?: ComponentSize;
  /** Accessible label — required when the icon conveys meaning */
  label?: string;
  /** Render child directly via Slot (e.g. raw SVG) */
  asChild?: boolean;
}

/* ─── Component ───────────────────────────────────────── */

const Icon = React.forwardRef<HTMLSpanElement, IconProps>(
  (
    { size = "md", label, asChild = false, className, children, ...rest },
    ref,
  ) => {
    const Comp = asChild ? Slot : "span";

    return (
      <Comp
        ref={ref}
        role={label ? "img" : "presentation"}
        aria-label={label}
        aria-hidden={!label}
        className={cn(
          "inline-flex items-center justify-center shrink-0",
          sizeStyles[size],
          className,
        )}
        {...rest}
      >
        {children}
      </Comp>
    );
  },
);

Icon.displayName = "Icon";
export { Icon };
