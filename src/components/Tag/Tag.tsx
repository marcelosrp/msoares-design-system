import React from "react";
import { cn } from "../../utils/cn";

/* ─── Types ───────────────────────────────────────────── */

export type TagVariant =
  | "default"
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "error"
  | "info"
  | "outline";

export type TagSize = "sm" | "md";

/* ─── Style maps ──────────────────────────────────────── */

const variantStyles: Record<TagVariant, string> = {
  default: "bg-neutral-100 text-neutral-700 border-neutral-200",
  primary: "bg-brand-50 text-brand-700 border-brand-200",
  secondary: "bg-accent-50 text-accent-700 border-accent-200",
  success: "bg-success-50 text-success-700 border-success-500/20",
  warning: "bg-warning-50 text-warning-700 border-warning-500/20",
  error: "bg-error-50 text-error-700 border-error-500/20",
  info: "bg-info-50 text-info-700 border-info-500/20",
  outline: "bg-transparent text-neutral-700 border-neutral-300",
};

const sizeStyles: Record<TagSize, string> = {
  sm: "px-2 py-0.5 text-xs gap-1",
  md: "px-2.5 py-1 text-sm gap-1.5",
};

/* ─── Props ───────────────────────────────────────────── */

export interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: TagVariant;
  size?: TagSize;
  /** Icon displayed before children */
  leftIcon?: React.ReactNode;
  /** Callback when the remove button is clicked */
  onRemove?: () => void;
}

/* ─── Component ───────────────────────────────────────── */

const Tag = React.forwardRef<HTMLSpanElement, TagProps>(
  (
    {
      variant = "default",
      size = "md",
      leftIcon,
      onRemove,
      className,
      children,
      onClick,
      ...rest
    },
    ref,
  ) => {
    const isClickable = !!onClick;

    return (
      <span
        ref={ref}
        role={isClickable ? "button" : undefined}
        tabIndex={isClickable ? 0 : undefined}
        onClick={onClick}
        onKeyDown={
          isClickable
            ? (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onClick?.(e as unknown as React.MouseEvent<HTMLSpanElement>);
                }
              }
            : undefined
        }
        className={cn(
          "inline-flex items-center border rounded-md font-medium whitespace-nowrap",
          "transition-colors duration-150 ease-in-out",
          variantStyles[variant],
          sizeStyles[size],
          isClickable && "cursor-pointer hover:opacity-80",
          className,
        )}
        {...rest}
      >
        {leftIcon && (
          <span className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
            {leftIcon}
          </span>
        )}
        {children}
        {onRemove && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onRemove();
            }}
            className={cn(
              "ml-0.5 -mr-0.5 rounded-sm p-0.5 shrink-0",
              "hover:bg-black/10 transition-colors",
              "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-current",
            )}
            aria-label="Remove"
          >
            <svg
              className="h-3 w-3"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        )}
      </span>
    );
  },
);

Tag.displayName = "Tag";
export { Tag };
