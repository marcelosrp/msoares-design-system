import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Icon } from "./Icon";

describe("Icon", () => {
  const SampleSvg = () => (
    <svg data-testid="svg" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" />
    </svg>
  );

  it("renders children", () => {
    render(
      <Icon>
        <SampleSvg />
      </Icon>,
    );
    expect(screen.getByTestId("svg")).toBeInTheDocument();
  });

  it("is decorative (presentation) by default", () => {
    const { container } = render(
      <Icon>
        <SampleSvg />
      </Icon>,
    );
    const span = container.firstChild as HTMLElement;
    expect(span).toHaveAttribute("role", "presentation");
    expect(span).toHaveAttribute("aria-hidden", "true");
  });

  it("is accessible (img role) when label is provided", () => {
    const { container } = render(
      <Icon label="Favorite">
        <SampleSvg />
      </Icon>,
    );
    const span = container.firstChild as HTMLElement;
    expect(span).toHaveAttribute("role", "img");
    expect(span).toHaveAttribute("aria-label", "Favorite");
    expect(span).not.toHaveAttribute("aria-hidden", "true");
  });

  it("applies size classes", () => {
    const { container } = render(
      <Icon size="lg">
        <SampleSvg />
      </Icon>,
    );
    expect(container.firstChild).toHaveClass("h-6", "w-6");
  });

  it("merges custom className", () => {
    const { container } = render(
      <Icon className="text-red-500">
        <SampleSvg />
      </Icon>,
    );
    expect(container.firstChild).toHaveClass("text-red-500");
  });

  it("forwards ref", () => {
    const ref = { current: null as HTMLSpanElement | null };
    render(
      <Icon ref={ref}>
        <SampleSvg />
      </Icon>,
    );
    expect(ref.current).toBeInstanceOf(HTMLSpanElement);
  });
});
