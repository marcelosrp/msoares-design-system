import type { Meta, StoryObj } from "@storybook/react";
import { Heading } from "./Heading";
import { Text } from "./Text";
import { Label } from "./Label";

/* ─── Heading Meta ────────────────────────────────────── */

const headingMeta: Meta<typeof Heading> = {
  title: "Components/Typography/Heading",
  component: Heading,
  tags: ["autodocs"],
  argTypes: {
    level: {
      control: "select",
      options: ["h1", "h2", "h3", "h4", "h5", "h6"],
    },
    weight: {
      control: "select",
      options: ["light", "normal", "medium", "semibold", "bold"],
    },
    align: {
      control: "select",
      options: ["left", "center", "right"],
    },
    truncate: { control: "boolean" },
    asChild: { control: "boolean" },
  },
};

export default headingMeta;
type Story = StoryObj<typeof Heading>;

/* ─── Heading Stories ─────────────────────────────────── */

export const Playground: Story = {
  args: {
    children: "Design System",
    level: "h2",
    weight: "bold",
  },
};

export const AllLevels: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <Heading level="h1">Heading 1</Heading>
      <Heading level="h2">Heading 2</Heading>
      <Heading level="h3">Heading 3</Heading>
      <Heading level="h4">Heading 4</Heading>
      <Heading level="h5">Heading 5</Heading>
      <Heading level="h6">Heading 6</Heading>
    </div>
  ),
};

export const Weights: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      <Heading level="h3" weight="light">Light</Heading>
      <Heading level="h3" weight="normal">Normal</Heading>
      <Heading level="h3" weight="medium">Medium</Heading>
      <Heading level="h3" weight="semibold">Semibold</Heading>
      <Heading level="h3" weight="bold">Bold</Heading>
    </div>
  ),
};

export const Truncated: Story = {
  render: () => (
    <div className="w-64">
      <Heading level="h3" truncate>
        This is a very long heading that should be truncated with ellipsis
      </Heading>
    </div>
  ),
};

export const AsChild: Story = {
  render: () => (
    <Heading level="h1" asChild>
      <a href="#" className="hover:underline">
        Clickable Heading as Link
      </a>
    </Heading>
  ),
};
