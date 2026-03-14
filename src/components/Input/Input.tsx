import React from "react";
import { cn } from "../../utils/cn";
import type { ComponentSize } from "../../types/shared";

/* ─── Size maps ───────────────────────────────────────── */

const sizeStyles: Record<ComponentSize, string> = {
  xs: "h-7 px-2 text-xs",
  sm: "h-8 px-2.5 text-sm",
  md: "h-9 px-3 text-sm",
  lg: "h-10 px-3.5 text-base",
  xl: "h-12 px-4 text-base",
};

const iconPaddingLeft: Record<ComponentSize, string> = {
  xs: "pl-7",
  sm: "pl-8",
  md: "pl-9",
  lg: "pl-10",
  xl: "pl-12",
};

const iconPaddingRight: Record<ComponentSize, string> = {
  xs: "pr-7",
  sm: "pr-8",
  md: "pr-9",
  lg: "pr-10",
  xl: "pr-12",
};

const iconSizeStyles: Record<ComponentSize, string> = {
  xs: "h-3.5 w-3.5",
  sm: "h-4 w-4",
  md: "h-4 w-4",
  lg: "h-5 w-5",
  xl: "h-5 w-5",
};

/* ─── Props ───────────────────────────────────────────── */

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  size?: ComponentSize;
  /** Error state — applies red border */
  error?: boolean;
  /** Icon placed inside the input on the left */
  leftIcon?: React.ReactNode;
  /** Icon placed inside the input on the right */
  rightIcon?: React.ReactNode;
  /** Text prefix rendered inside the input (e.g. "https://") */
  prefix?: string;
  /** Text suffix rendered inside the input (e.g. ".com") */
  suffix?: string;
}

/* ─── Component ───────────────────────────────────────── */

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      size = "md",
      error = false,
      leftIcon,
      rightIcon,
      prefix,
      suffix,
      className,
      ...rest
    },
    ref,
  ) => {
    const hasLeftAddon = !!leftIcon || !!prefix;
    const hasRightAddon = !!rightIcon || !!suffix;

    return (
      <div className="relative flex items-center w-full">
        {/* Left icon */}
        {leftIcon && (
          <span
            className={cn(
              "absolute left-2.5 pointer-events-none text-neutral-500",
              iconSizeStyles[size],
            )}
          >
            {leftIcon}
          </span>
        )}

        {/* Prefix */}
        {prefix && (
          <span
            className={cn(
              "absolute left-2.5 select-none text-neutral-500",
              size === "xs" || size === "sm" ? "text-xs" : "text-sm",
            )}
          >
            {prefix}
          </span>
        )}

        <input
          ref={ref}
          className={cn(
            "w-full rounded-md border bg-white font-body",
            "transition-colors duration-150 ease-in-out",
            "placeholder:text-neutral-400",
            "focus:outline-none focus:ring-2 focus:ring-offset-0",
            "disabled:cursor-not-allowed disabled:opacity-50",
            error
              ? "border-error-500 focus:ring-error-500/30"
              : "border-neutral-300 focus:ring-brand-500/30 focus:border-brand-500",
            sizeStyles[size],
            hasLeftAddon && iconPaddingLeft[size],
            hasRightAddon && iconPaddingRight[size],
            className,
          )}
          aria-invalid={error || undefined}
          {...rest}
        />

        {/* Suffix */}
        {suffix && (
          <span
            className={cn(
              "absolute right-2.5 select-none text-neutral-500",
              size === "xs" || size === "sm" ? "text-xs" : "text-sm",
            )}
          >
            {suffix}
          </span>
        )}

        {/* Right icon */}
        {rightIcon && (
          <span
            className={cn(
              "absolute right-2.5 pointer-events-none text-neutral-500",
              iconSizeStyles[size],
            )}
          >
            {rightIcon}
          </span>
        )}
      </div>
    );
  },
);

Input.displayName = "Input";
export { Input };
