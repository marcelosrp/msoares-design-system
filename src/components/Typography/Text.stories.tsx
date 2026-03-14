import type { Meta, StoryObj } from "@storybook/react";
import { Text } from "./Text";

const meta: Meta<typeof Text> = {
  title: "Components/Typography/Text",
  component: Text,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["body-lg", "body-md", "body-sm", "caption", "overline"],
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

export default meta;
type Story = StoryObj<typeof Text>;

/* ─── Stories ─────────────────────────────────────────── */

export const Playground: Story = {
  args: {
    children:
      "The quick brown fox jumps over the lazy dog. This is a sample text to demonstrate the component.",
    variant: "body-md",
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <Text variant="body-lg">Body Large — Lorem ipsum dolor sit amet</Text>
      <Text variant="body-md">Body Medium — Lorem ipsum dolor sit amet</Text>
      <Text variant="body-sm">Body Small — Lorem ipsum dolor sit amet</Text>
      <Text variant="caption">Caption — Lorem ipsum dolor sit amet</Text>
      <Text variant="overline">Overline — Lorem ipsum dolor sit amet</Text>
    </div>
  ),
};

export const Weights: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      <Text weight="light">Light text</Text>
      <Text weight="normal">Normal text</Text>
      <Text weight="medium">Medium text</Text>
      <Text weight="semibold">Semibold text</Text>
      <Text weight="bold">Bold text</Text>
    </div>
  ),
};

export const Truncated: Story = {
  render: () => (
    <div className="w-48">
      <Text truncate>
        This is a very long text that should be truncated with an ellipsis at the
        end.
      </Text>
    </div>
  ),
};

export const AsChild: Story = {
  render: () => (
    <Text variant="body-md" asChild>
      <a href="#" className="text-brand-600 hover:underline">
        I render as a link
      </a>
    </Text>
  ),
};
