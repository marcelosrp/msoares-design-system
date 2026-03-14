import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { FormField } from "./FormField";
import { Input } from "./Input";

describe("FormField", () => {
  it("renders label with htmlFor", () => {
    render(
      <FormField label="Email" htmlFor="email">
        <Input id="email" />
      </FormField>,
    );
    const label = screen.getByText("Email");
    expect(label).toBeInTheDocument();
    expect(label).toHaveAttribute("for", "email");
  });

  it("shows required asterisk", () => {
    render(
      <FormField label="Name" required htmlFor="name">
        <Input id="name" />
      </FormField>,
    );
    expect(screen.getByText("*")).toBeInTheDocument();
  });

  it("renders helperText", () => {
    render(
      <FormField helperText="We won't share it.">
        <Input />
      </FormField>,
    );
    expect(screen.getByText("We won't share it.")).toBeInTheDocument();
  });

  it("renders error message with alert role", () => {
    render(
      <FormField error="Invalid email">
        <Input error />
      </FormField>,
    );
    const errorMsg = screen.getByRole("alert");
    expect(errorMsg).toHaveTextContent("Invalid email");
  });

  it("error replaces helperText", () => {
    render(
      <FormField helperText="Some help" error="Something went wrong">
        <Input error />
      </FormField>,
    );
    expect(screen.getByText("Something went wrong")).toBeInTheDocument();
    expect(screen.queryByText("Some help")).not.toBeInTheDocument();
  });

  it("renders children (Input)", () => {
    render(
      <FormField label="Test">
        <Input placeholder="inner" />
      </FormField>,
    );
    expect(screen.getByPlaceholderText("inner")).toBeInTheDocument();
  });

  it("forwards ref", () => {
    const ref = { current: null as HTMLDivElement | null };
    render(
      <FormField ref={ref}>
        <Input />
      </FormField>,
    );
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});
