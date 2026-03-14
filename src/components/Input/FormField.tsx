import React from "react";
import { Label as RadixLabel } from "@radix-ui/react-label";
import { cn } from "../../utils/cn";

/* ─── Props ───────────────────────────────────────────── */

export interface FormFieldProps {
  /** Label text displayed above the input */
  label?: string;
  /** Helper text displayed below the input */
  helperText?: string;
  /** Error message — replaces helperText and sets error visual */
  error?: string;
  /** Whether the field is required */
  required?: boolean;
  /** Unique id to link label → input (should match the input's id) */
  htmlFor?: string;
  className?: string;
  children: React.ReactNode;
}

/* ─── Component ───────────────────────────────────────── */

const FormField = React.forwardRef<HTMLDivElement, FormFieldProps>(
  (
    { label, helperText, error, required, htmlFor, className, children },
    ref,
  ) => {
    const message = error || helperText;

    return (
      <div ref={ref} className={cn("flex flex-col gap-1.5 w-full", className)}>
        {label && (
          <RadixLabel
            htmlFor={htmlFor}
            className="text-sm font-medium text-neutral-900"
          >
            {label}
            {required && (
              <span className="text-error-500 ml-0.5" aria-hidden="true">
                *
              </span>
            )}
          </RadixLabel>
        )}

        {children}

        {message && (
          <p
            className={cn(
              "text-xs",
              error ? "text-error-500" : "text-neutral-500",
            )}
            role={error ? "alert" : undefined}
          >
            {message}
          </p>
        )}
      </div>
    );
  },
);

FormField.displayName = "FormField";
export { FormField };
