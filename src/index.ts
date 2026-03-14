/* ─── Components ──────────────────────────────────────── */

export { Button } from "./components/Button";
export type { ButtonProps, ButtonVariant } from "./components/Button";

export { Input, FormField } from "./components/Input";
export type { InputProps, FormFieldProps } from "./components/Input";

export { Heading, Text, Label } from "./components/Typography";
export type {
  HeadingProps,
  HeadingLevel,
  FontWeight,
  TextAlign,
  TextProps,
  TextVariant,
  LabelProps,
} from "./components/Typography";

export { Badge } from "./components/Badge";
export type { BadgeProps, BadgeVariant, BadgeSize } from "./components/Badge";

export { Tag } from "./components/Tag";
export type { TagProps, TagVariant, TagSize } from "./components/Tag";

export { Icon } from "./components/Icon";
export type { IconProps } from "./components/Icon";

/* ─── Utilities ───────────────────────────────────────── */

export { cn, twMerge, twJoin } from "./utils/cn";

/* ─── Types ───────────────────────────────────────────── */

export type { ComponentSize } from "./types/shared";
