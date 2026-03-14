import React from "react";
import { Label as RadixLabel } from "@radix-ui/react-label";
import { cn } from "../../utils/cn";

/* ─── Props ───────────────────────────────────────────── */

export interface LabelProps
  extends React.ComponentPropsWithoutRef<typeof RadixLabel> {
  /** Show required asterisk */
  required?: boolean;
}

/* ─── Component ───────────────────────────────────────── */

const Label = React.forwardRef<HTMLLabelElement, LabelProps>(
  ({ required, className, children, ...rest }, ref) => {
    return (
      <RadixLabel
        ref={ref}
        className={cn(
          "text-sm font-medium text-neutral-900 font-body",
          "peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
          className,
        )}
        {...rest}
      >
        {children}
        {required && (
          <span className="text-error-500 ml-0.5" aria-hidden="true">
            *
          </span>
        )}
      </RadixLabel>
    );
  },
);

Label.displayName = "Label";
export { Label };
