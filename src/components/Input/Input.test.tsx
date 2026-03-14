import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Input } from "./Input";

describe("Input", () => {
  it("renders a text input by default", () => {
    render(<Input placeholder="Email" />);
    const input = screen.getByPlaceholderText("Email");
    expect(input).toBeInTheDocument();
    expect(input.tagName).toBe("INPUT");
  });

  it("applies size classes", () => {
    render(<Input size="lg" placeholder="Large" />);
    expect(screen.getByPlaceholderText("Large")).toHaveClass("h-10");
  });

  it("sets aria-invalid when error is true", () => {
    render(<Input error placeholder="Bad" />);
    expect(screen.getByPlaceholderText("Bad")).toHaveAttribute(
      "aria-invalid",
      "true",
    );
  });

  it("does not set aria-invalid when no error", () => {
    render(<Input placeholder="Good" />);
    expect(screen.getByPlaceholderText("Good")).not.toHaveAttribute(
      "aria-invalid",
    );
  });

  it("applies error border classes", () => {
    render(<Input error placeholder="Err" />);
    expect(screen.getByPlaceholderText("Err")).toHaveClass("border-error-500");
  });

  it("renders leftIcon", () => {
    render(
      <Input leftIcon={<span data-testid="search">🔍</span>} placeholder="s" />,
    );
    expect(screen.getByTestId("search")).toBeInTheDocument();
  });

  it("renders rightIcon", () => {
    render(
      <Input
        rightIcon={<span data-testid="eye">👁</span>}
        placeholder="pw"
      />,
    );
    expect(screen.getByTestId("eye")).toBeInTheDocument();
  });

  it("renders prefix text", () => {
    render(<Input prefix="https://" placeholder="url" />);
    expect(screen.getByText("https://")).toBeInTheDocument();
  });

  it("renders suffix text", () => {
    render(<Input suffix=".com" placeholder="domain" />);
    expect(screen.getByText(".com")).toBeInTheDocument();
  });

  it("is disabled when disabled prop is passed", () => {
    render(<Input disabled placeholder="Nope" />);
    expect(screen.getByPlaceholderText("Nope")).toBeDisabled();
  });

  it("forwards ref", () => {
    const ref = { current: null as HTMLInputElement | null };
    render(<Input ref={ref} placeholder="ref" />);
    expect(ref.current).toBeInstanceOf(HTMLInputElement);
  });

  it("merges custom className on the input element", () => {
    render(<Input className="my-custom" placeholder="cls" />);
    expect(screen.getByPlaceholderText("cls")).toHaveClass("my-custom");
  });
});
