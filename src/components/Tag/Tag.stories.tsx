import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { Tag } from "./Tag";

/* ─── Icon ────────────────────────────────────────────── */

const CodeIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
  </svg>
);

/* ─── Meta ────────────────────────────────────────────── */

const meta: Meta<typeof Tag> = {
  title: "Components/Tag",
  component: Tag,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: [
        "default",
        "primary",
        "secondary",
        "success",
        "warning",
        "error",
        "info",
        "outline",
      ],
    },
    size: {
      control: "select",
      options: ["sm", "md"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Tag>;

/* ─── Stories ─────────────────────────────────────────── */

export const Playground: Story = {
  args: {
    children: "Tag",
    variant: "default",
    size: "md",
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Tag variant="default">Default</Tag>
      <Tag variant="primary">Primary</Tag>
      <Tag variant="secondary">Secondary</Tag>
      <Tag variant="success">Success</Tag>
      <Tag variant="warning">Warning</Tag>
      <Tag variant="error">Error</Tag>
      <Tag variant="info">Info</Tag>
      <Tag variant="outline">Outline</Tag>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Tag size="sm" variant="primary">Small</Tag>
      <Tag size="md" variant="primary">Medium</Tag>
    </div>
  ),
};

export const WithIcon: Story = {
  args: {
    children: "TypeScript",
    leftIcon: <CodeIcon />,
    variant: "primary",
  },
};

export const Removable: Story = {
  args: {
    children: "Active filter",
    variant: "info",
    onRemove: fn(),
  },
};

export const RemovableList: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Tag variant="primary" onRemove={fn()}>
        React
      </Tag>
      <Tag variant="success" onRemove={fn()}>
        TypeScript
      </Tag>
      <Tag variant="info" onRemove={fn()}>
        Tailwind
      </Tag>
      <Tag variant="secondary" onRemove={fn()}>
        Vite
      </Tag>
    </div>
  ),
};

export const Clickable: Story = {
  args: {
    children: "Click me",
    variant: "outline",
    onClick: fn(),
  },
};

export const WithIconAndRemovable: Story = {
  args: {
    children: "TypeScript",
    leftIcon: <CodeIcon />,
    variant: "primary",
    onRemove: fn(),
  },
};
