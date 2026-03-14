import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { Tag } from "./Tag";

describe("Tag", () => {
  it("renders children text", () => {
    render(<Tag>React</Tag>);
    expect(screen.getByText("React")).toBeInTheDocument();
  });

  it("applies variant classes", () => {
    render(<Tag variant="primary">Primary</Tag>);
    expect(screen.getByText("Primary")).toHaveClass("text-brand-700");
  });

  it("renders leftIcon", () => {
    render(
      <Tag leftIcon={<span data-testid="ico">⚡</span>}>Fast</Tag>,
    );
    expect(screen.getByTestId("ico")).toBeInTheDocument();
  });

  it("renders remove button when onRemove is provided", () => {
    render(<Tag onRemove={() => {}}>Removable</Tag>);
    expect(screen.getByRole("button", { name: "Remove" })).toBeInTheDocument();
  });

  it("does not render remove button without onRemove", () => {
    render(<Tag>Static</Tag>);
    expect(screen.queryByRole("button", { name: "Remove" })).not.toBeInTheDocument();
  });

  it("calls onRemove when remove button is clicked", async () => {
    const user = userEvent.setup();
    const handleRemove = vi.fn();
    render(<Tag onRemove={handleRemove}>Filter</Tag>);
    await user.click(screen.getByRole("button", { name: "Remove" }));
    expect(handleRemove).toHaveBeenCalledOnce();
  });

  it("does not propagate click to parent when remove is clicked", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    const handleRemove = vi.fn();
    render(
      <Tag onClick={handleClick} onRemove={handleRemove}>
        Both
      </Tag>,
    );
    await user.click(screen.getByRole("button", { name: "Remove" }));
    expect(handleRemove).toHaveBeenCalledOnce();
    expect(handleClick).not.toHaveBeenCalled();
  });

  it("has role=button and tabIndex when onClick is provided", () => {
    render(<Tag onClick={() => {}}>Clickable</Tag>);
    const tag = screen.getByRole("button", { name: "Clickable" });
    expect(tag).toHaveAttribute("tabindex", "0");
  });

  it("does not have role=button without onClick", () => {
    render(<Tag>Passive</Tag>);
    expect(screen.getByText("Passive")).not.toHaveAttribute("role");
  });

  it("triggers onClick on Enter key", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(<Tag onClick={handleClick}>Enter</Tag>);
    const tag = screen.getByRole("button", { name: "Enter" });
    tag.focus();
    await user.keyboard("{Enter}");
    expect(handleClick).toHaveBeenCalledOnce();
  });

  it("triggers onClick on Space key", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(<Tag onClick={handleClick}>Space</Tag>);
    const tag = screen.getByRole("button", { name: "Space" });
    tag.focus();
    await user.keyboard(" ");
    expect(handleClick).toHaveBeenCalledOnce();
  });

  it("forwards ref", () => {
    const ref = { current: null as HTMLSpanElement | null };
    render(<Tag ref={ref}>Ref</Tag>);
    expect(ref.current).toBeInstanceOf(HTMLSpanElement);
  });
});
