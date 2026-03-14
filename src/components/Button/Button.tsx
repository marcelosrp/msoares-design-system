import React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "../../utils/cn";
import type { ComponentSize } from "../../types/shared";

/* ─── Variant / Size maps ─────────────────────────────── */

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "link"
  | "destructive";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-600 text-white hover:bg-brand-700 active:bg-brand-800 focus-visible:ring-brand-500",
  secondary:
    "bg-neutral-200 text-neutral-900 hover:bg-neutral-300 active:bg-neutral-400 focus-visible:ring-neutral-400",
  outline:
    "border border-neutral-300 bg-transparent text-neutral-900 hover:bg-neutral-100 active:bg-neutral-200 focus-visible:ring-neutral-400",
  ghost:
    "bg-transparent text-neutral-900 hover:bg-neutral-100 active:bg-neutral-200 focus-visible:ring-neutral-400",
  link: "bg-transparent text-brand-600 underline-offset-4 hover:underline focus-visible:ring-brand-500 p-0 h-auto",
  destructive:
    "bg-error-500 text-white hover:bg-error-700 active:bg-error-700 focus-visible:ring-error-500",
};

const sizeStyles: Record<ComponentSize, string> = {
  xs: "h-7 px-2.5 text-xs gap-1",
  sm: "h-8 px-3 text-sm gap-1.5",
  md: "h-9 px-4 text-sm gap-2",
  lg: "h-10 px-5 text-base gap-2",
  xl: "h-12 px-6 text-base gap-2.5",
};

const iconOnlySizeStyles: Record<ComponentSize, string> = {
  xs: "h-7 w-7",
  sm: "h-8 w-8",
  md: "h-9 w-9",
  lg: "h-10 w-10",
  xl: "h-12 w-12",
};

/* ─── Props ───────────────────────────────────────────── */

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ComponentSize;
  /** Render as child element (Radix Slot pattern) */
  asChild?: boolean;
  /** Icon displayed before children */
  leftIcon?: React.ReactNode;
  /** Icon displayed after children */
  rightIcon?: React.ReactNode;
  /** Render as icon-only button (square). Must provide aria-label. */
  icon?: React.ReactNode;
  /** Show loading spinner and disable interaction */
  loading?: boolean;
}

/* ─── Component ───────────────────────────────────────── */

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      asChild = false,
      leftIcon,
      rightIcon,
      icon,
      loading = false,
      disabled,
      className,
      children,
      ...rest
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : "button";
    const isIconOnly = !!icon && !children;
    const isDisabled = disabled || loading;

    const sharedClassName = cn(
      "inline-flex items-center justify-center font-medium rounded-md",
      "transition-colors duration-150 ease-in-out",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
      "disabled:pointer-events-none disabled:opacity-50",
      variantStyles[variant],
      isIconOnly ? iconOnlySizeStyles[size] : sizeStyles[size],
      className,
    );

    // asChild: merge props onto the single child element — no extra wrappers
    if (asChild) {
      return (
        <Slot ref={ref} disabled={isDisabled} className={sharedClassName} {...rest}>
          {children}
        </Slot>
      );
    }

    return (
      <button
        ref={ref}
        disabled={isDisabled}
        className={sharedClassName}
        {...rest}
      >
        {loading && <Spinner className="animate-spin" />}
        {!loading && !isIconOnly && leftIcon}
        {isIconOnly ? icon : children}
        {!loading && !isIconOnly && rightIcon}
      </button>
    );
  },
);

Button.displayName = "Button";
export { Button };

/* ─── Internal spinner ────────────────────────────────── */

function Spinner({ className }: { className?: string }) {
  return (
    <svg
      className={cn("h-4 w-4", className)}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
      />
    </svg>
  );
}
