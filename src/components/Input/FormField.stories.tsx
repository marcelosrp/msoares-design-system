import type { Meta, StoryObj } from "@storybook/react";
import { FormField } from "./FormField";
import { Input } from "./Input";

/* ─── Icon ────────────────────────────────────────────── */

const MailIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

/* ─── Meta ────────────────────────────────────────────── */

const meta: Meta<typeof FormField> = {
  title: "Components/FormField",
  component: FormField,
  tags: ["autodocs"],
  argTypes: {
    label: { control: "text" },
    helperText: { control: "text" },
    error: { control: "text" },
    required: { control: "boolean" },
  },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof FormField>;

/* ─── Stories ─────────────────────────────────────────── */

export const Playground: Story = {
  args: {
    label: "Email",
    helperText: "We'll never share your email.",
    htmlFor: "email-playground",
    children: <Input id="email-playground" placeholder="you@example.com" />,
  },
};

export const WithLabel: Story = {
  args: {
    label: "Full name",
    htmlFor: "fullname",
    children: <Input id="fullname" placeholder="John Doe" />,
  },
};

export const Required: Story = {
  args: {
    label: "Email",
    required: true,
    htmlFor: "email-req",
    children: <Input id="email-req" placeholder="you@example.com" />,
  },
};

export const WithHelperText: Story = {
  args: {
    label: "Username",
    helperText: "Must be at least 3 characters.",
    htmlFor: "username",
    children: <Input id="username" placeholder="johndoe" />,
  },
};

export const WithError: Story = {
  args: {
    label: "Email",
    error: "Please enter a valid email address.",
    required: true,
    htmlFor: "email-error",
    children: (
      <Input
        id="email-error"
        placeholder="you@example.com"
        error
        defaultValue="not-an-email"
      />
    ),
  },
};

export const WithIconAndError: Story = {
  args: {
    label: "Email",
    error: "This email is already in use.",
    required: true,
    htmlFor: "email-icon-error",
    children: (
      <Input
        id="email-icon-error"
        placeholder="you@example.com"
        leftIcon={<MailIcon />}
        error
        defaultValue="taken@email.com"
      />
    ),
  },
};

export const CompleteForm: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-80">
      <FormField label="First name" htmlFor="fname" required>
        <Input id="fname" placeholder="John" />
      </FormField>
      <FormField label="Last name" htmlFor="lname" required>
        <Input id="lname" placeholder="Doe" />
      </FormField>
      <FormField
        label="Email"
        htmlFor="email-form"
        required
        helperText="We'll use this for notifications."
      >
        <Input
          id="email-form"
          placeholder="you@example.com"
          leftIcon={<MailIcon />}
        />
      </FormField>
      <FormField
        label="Website"
        htmlFor="website"
        helperText="Optional"
      >
        <Input id="website" prefix="https://" placeholder="example.com" />
      </FormField>
    </div>
  ),
};
