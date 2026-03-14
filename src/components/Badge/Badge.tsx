import React from "react";
import { cn } from "../../utils/cn";

/* ─── Types ───────────────────────────────────────────── */

export type BadgeVariant =
  | "default"
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "error"
  | "info"
  | "outline";

export type BadgeSize = "sm" | "md";

/* ─── Style maps ──────────────────────────────────────── */

const variantStyles: Record<BadgeVariant, string> = {
  default: "bg-neutral-100 text-neutral-700",
  primary: "bg-brand-100 text-brand-700",
  secondary: "bg-accent-100 text-accent-700",
  success: "bg-success-50 text-success-700",
  warning: "bg-warning-50 text-warning-700",
  error: "bg-error-50 text-error-700",
  info: "bg-info-50 text-info-700",
  outline: "border border-neutral-300 text-neutral-700 bg-transparent",
};

const sizeStyles: Record<BadgeSize, string> = {
  sm: "px-1.5 py-0.5 text-xs",
  md: "px-2 py-0.5 text-xs",
};

/* ─── Props ───────────────────────────────────────────── */

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
  /** Show a small dot indicator before text */
  dot?: boolean;
  /** Icon displayed before children */
  leftIcon?: React.ReactNode;
}

/* ─── Component ───────────────────────────────────────── */

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  (
    {
      variant = "default",
      size = "md",
      dot = false,
      leftIcon,
      className,
      children,
      ...rest
    },
    ref,
  ) => {
    return (
      <span
        ref={ref}
        className={cn(
          "inline-flex items-center gap-1 rounded-full font-medium whitespace-nowrap",
          variantStyles[variant],
          sizeStyles[size],
          className,
        )}
        {...rest}
      >
        {dot && (
          <span
            className="h-1.5 w-1.5 rounded-full bg-current shrink-0"
            aria-hidden="true"
          />
        )}
        {leftIcon && (
          <span className="h-3 w-3 shrink-0" aria-hidden="true">
            {leftIcon}
          </span>
        )}
        {children}
      </span>
    );
  },
);

Badge.displayName = "Badge";
export { Badge };
