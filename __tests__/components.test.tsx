/**
 * Component rendering tests — verify each component renders without
 * crashing and contains expected UI elements.
 */
import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";

// ── Header ────────────────────────────────────────────────────────────────────

import Header from "@/components/Header";
import IconRenderer from "@/components/IconRenderer";

describe("Header", () => {
  it("renders the P brand icon and title", () => {
    render(<Header savedCount={0} onOpenLibrary={jest.fn()} />);
    expect(screen.getByText("P")).toBeInTheDocument();
    expect(screen.getByText("AI-Native Prompt Architect")).toBeInTheDocument();
  });

  it("renders the author attribution with Telegram link", () => {
    render(<Header savedCount={0} onOpenLibrary={jest.fn()} />);
    expect(screen.getByText(/Built by/i)).toBeInTheDocument();
    const link = screen.getByRole("link", { name: "@TechYada21" });
    expect(link).toHaveAttribute("href", "https://t.me/Techyada21");
    expect(link).toHaveAttribute("target", "_blank");
  });

  it("shows badge count when savedCount > 0", () => {
    render(<Header savedCount={5} onOpenLibrary={jest.fn()} />);
    expect(screen.getByText("5")).toBeInTheDocument();
  });

  it("shows 99+ when savedCount exceeds 99", () => {
    render(<Header savedCount={150} onOpenLibrary={jest.fn()} />);
    expect(screen.getByText("99+")).toBeInTheDocument();
  });

  it("hides badge when savedCount is 0", () => {
    render(<Header savedCount={0} onOpenLibrary={jest.fn()} />);
    expect(screen.queryByText("0")).not.toBeInTheDocument();
  });

  it("renders GitHub link with correct href", () => {
    render(<Header savedCount={0} onOpenLibrary={jest.fn()} />);
    const ghLink = screen.getByTitle("View on GitHub");
    expect(ghLink).toHaveAttribute(
      "href",
      "https://github.com/yared2124/Prompt-helper"
    );
    expect(ghLink).toHaveAttribute("target", "_blank");
  });

  it("calls onOpenLibrary when library button is clicked", () => {
    const onOpen = jest.fn();
    render(<Header savedCount={0} onOpenLibrary={onOpen} />);
    screen.getByTitle("Open Saved Prompts Library").click();
    expect(onOpen).toHaveBeenCalledTimes(1);
  });
});

// ── IconRenderer ──────────────────────────────────────────────────────────────

describe("IconRenderer", () => {
  it("renders a known icon without crashing", () => {
    const { container } = render(<IconRenderer name="Code2" />);
    expect(container.querySelector("svg")).toBeInTheDocument();
  });

  it("falls back to Bot for an unknown icon name", () => {
    const { container } = render(<IconRenderer name="NonExistentIcon" />);
    // Still renders an SVG (the fallback Bot)
    expect(container.querySelector("svg")).toBeInTheDocument();
  });

  it("passes size and className props through", () => {
    const { container } = render(
      <IconRenderer name="Zap" size={24} className="text-red-500" />
    );
    const svg = container.querySelector("svg");
    expect(svg).toHaveClass("text-red-500");
  });
});
