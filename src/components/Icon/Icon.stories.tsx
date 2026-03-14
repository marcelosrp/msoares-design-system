import type { Meta, StoryObj } from "@storybook/react";
import { Icon } from "./Icon";

/* ─── Sample SVGs ─────────────────────────────────────── */

const HeartSvg = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

const StarSvg = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const BellSvg = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
);

/* ─── Meta ────────────────────────────────────────────── */

const meta: Meta<typeof Icon> = {
  title: "Components/Icon",
  component: Icon,
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "select",
      options: ["xs", "sm", "md", "lg", "xl"],
    },
    label: { control: "text" },
    asChild: { control: "boolean" },
  },
};

export default meta;
type Story = StoryObj<typeof Icon>;

/* ─── Stories ─────────────────────────────────────────── */

export const Playground: Story = {
  args: {
    size: "md",
    children: <HeartSvg />,
    label: "Favorite",
  },
};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-end gap-4">
      <div className="flex flex-col items-center gap-1">
        <Icon size="xs"><HeartSvg /></Icon>
        <span className="text-xs text-neutral-500">xs</span>
      </div>
      <div className="flex flex-col items-center gap-1">
        <Icon size="sm"><HeartSvg /></Icon>
        <span className="text-xs text-neutral-500">sm</span>
      </div>
      <div className="flex flex-col items-center gap-1">
        <Icon size="md"><HeartSvg /></Icon>
        <span className="text-xs text-neutral-500">md</span>
      </div>
      <div className="flex flex-col items-center gap-1">
        <Icon size="lg"><HeartSvg /></Icon>
        <span className="text-xs text-neutral-500">lg</span>
      </div>
      <div className="flex flex-col items-center gap-1">
        <Icon size="xl"><HeartSvg /></Icon>
        <span className="text-xs text-neutral-500">xl</span>
      </div>
    </div>
  ),
};

export const WithColor: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Icon size="lg" className="text-brand-600"><HeartSvg /></Icon>
      <Icon size="lg" className="text-error-500"><HeartSvg /></Icon>
      <Icon size="lg" className="text-success-500"><StarSvg /></Icon>
      <Icon size="lg" className="text-warning-500"><BellSvg /></Icon>
    </div>
  ),
};

export const Decorative: Story = {
  args: {
    size: "lg",
    children: <StarSvg />,
    className: "text-warning-500",
  },
  name: "Decorative (no label)",
};

export const Accessible: Story = {
  args: {
    size: "lg",
    children: <BellSvg />,
    label: "Notifications",
    className: "text-brand-600",
  },
  name: "Accessible (with label)",
};
