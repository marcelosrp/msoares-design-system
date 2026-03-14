import { twMerge, twJoin } from "tailwind-merge";

export { twMerge, twJoin };

/**
 * Concatenates class names with `twJoin` and resolves Tailwind conflicts with `twMerge`.
 */
export function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(twJoin(...inputs));
}
