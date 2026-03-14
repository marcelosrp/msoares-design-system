import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Heading } from "./Heading";
import { Text } from "./Text";
import { Label } from "./Label";

describe("Heading", () => {
  it("renders as h2 by default", () => {
    render(<Heading>Title</Heading>);
    const el = screen.getByText("Title");
    expect(el.tagName).toBe("H2");
  });

  it("renders the correct semantic tag for each level", () => {
    const levels = ["h1", "h2", "h3", "h4", "h5", "h6"] as const;
    levels.forEach((level) => {
      const { unmount } = render(<Heading level={level}>Test</Heading>);
      expect(screen.getByText("Test").tagName).toBe(level.toUpperCase());
      unmount();
    });
  });

  it("applies weight class", () => {
    render(<Heading weight="light">Light</Heading>);
    expect(screen.getByText("Light")).toHaveClass("font-light");
  });

  it("applies alignment class", () => {
    render(<Heading align="center">Center</Heading>);
    expect(screen.getByText("Center")).toHaveClass("text-center");
  });

  it("applies truncate class", () => {
    render(<Heading truncate>Truncated</Heading>);
    expect(screen.getByText("Truncated")).toHaveClass("truncate");
  });

  it("renders as child element with asChild", () => {
    render(
      <Heading level="h1" asChild>
        <a href="/page">Link Heading</a>
      </Heading>,
    );
    const el = screen.getByText("Link Heading");
    expect(el.tagName).toBe("A");
    expect(el).toHaveAttribute("href", "/page");
  });

  it("merges custom className", () => {
    render(<Heading className="extra">Cls</Heading>);
    expect(screen.getByText("Cls")).toHaveClass("extra");
  });
});

describe("Text", () => {
  it("renders as <p> by default (body-md)", () => {
    render(<Text>Paragraph</Text>);
    expect(screen.getByText("Paragraph").tagName).toBe("P");
  });

  it("renders as <span> for caption variant", () => {
    render(<Text variant="caption">Caption</Text>);
    expect(screen.getByText("Caption").tagName).toBe("SPAN");
  });

  it("renders as <span> for overline variant", () => {
    render(<Text variant="overline">Overline</Text>);
    const el = screen.getByText("Overline");
    expect(el.tagName).toBe("SPAN");
    expect(el).toHaveClass("uppercase");
  });

  it("applies weight", () => {
    render(<Text weight="bold">Bold</Text>);
    expect(screen.getByText("Bold")).toHaveClass("font-bold");
  });

  it("renders as child element with asChild", () => {
    render(
      <Text asChild>
        <a href="/link">As link</a>
      </Text>,
    );
    const el = screen.getByText("As link");
    expect(el.tagName).toBe("A");
  });
});

describe("Label", () => {
  it("renders a label element", () => {
    render(<Label htmlFor="input-1">Username</Label>);
    const el = screen.getByText("Username");
    expect(el.tagName).toBe("LABEL");
    expect(el).toHaveAttribute("for", "input-1");
  });

  it("shows required asterisk", () => {
    render(
      <Label required htmlFor="x">
        Email
      </Label>,
    );
    expect(screen.getByText("*")).toBeInTheDocument();
  });

  it("does not show asterisk when not required", () => {
    render(<Label htmlFor="y">Name</Label>);
    expect(screen.queryByText("*")).not.toBeInTheDocument();
  });
});
