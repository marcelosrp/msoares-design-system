import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Badge } from "./Badge";

describe("Badge", () => {
  it("renders children text", () => {
    render(<Badge>Active</Badge>);
    expect(screen.getByText("Active")).toBeInTheDocument();
  });

  it("renders as a span", () => {
    render(<Badge>Status</Badge>);
    expect(screen.getByText("Status").tagName).toBe("SPAN");
  });

  it("applies variant classes", () => {
    render(<Badge variant="success">Success</Badge>);
    expect(screen.getByText("Success")).toHaveClass("text-success-700");
  });

  it("applies size classes", () => {
    render(<Badge size="sm">Small</Badge>);
    expect(screen.getByText("Small")).toHaveClass("px-1.5");
  });

  it("renders dot indicator", () => {
    const { container } = render(<Badge dot>Online</Badge>);
    const dot = container.querySelector("[aria-hidden='true']");
    expect(dot).toBeInTheDocument();
    expect(dot).toHaveClass("rounded-full");
  });

  it("renders leftIcon", () => {
    render(
      <Badge leftIcon={<span data-testid="check">✓</span>}>Verified</Badge>,
    );
    expect(screen.getByTestId("check")).toBeInTheDocument();
  });

  it("merges custom className", () => {
    render(<Badge className="my-badge">Custom</Badge>);
    expect(screen.getByText("Custom")).toHaveClass("my-badge");
  });

  it("forwards ref", () => {
    const ref = { current: null as HTMLSpanElement | null };
    render(<Badge ref={ref}>Ref</Badge>);
    expect(ref.current).toBeInstanceOf(HTMLSpanElement);
  });
});
