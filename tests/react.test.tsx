import React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  StatCard,
  StatCardIcon,
  StatCardLabel,
  StatCardNoScript,
  StatCardRow,
  StatCardSkeleton,
  StatCardSparkline,
  StatCardTrend,
  StatCardValue,
} from "../src";

afterEach(() => {
  cleanup();
});

describe("React StatCard components", () => {
  it("renders StatCardRow and StatCard with rounded default", () => {
    render(
      <StatCardRow data-testid="row">
        <StatCard data-testid="card">
          <StatCardLabel>Revenue</StatCardLabel>
          <StatCardValue value={12500} compact prefix="$" />
        </StatCard>
      </StatCardRow>
    );

    expect(screen.getByTestId("row").className).toContain("sc-row");
    const card = screen.getByTestId("card");
    expect(card.className).toContain("sc-card");
    expect(card.getAttribute("data-clickable")).toBeNull();
    expect(screen.getByText("Revenue").className).toContain("sc-label");
    expect(screen.getByText("$12.5K").className).toContain("sc-value");
  });

  it("supports button mode, active state, and click handler", () => {
    const onClick = vi.fn();
    render(
      <StatCard as="button" active onClick={onClick}>
        Click Me
      </StatCard>
    );

    const btn = screen.getByRole("button", { name: "Click Me" });
    expect(btn.getAttribute("aria-pressed")).toBe("true");
    expect(btn.getAttribute("data-active")).toBe("true");
    expect(btn.getAttribute("data-clickable")).toBe("true");
    fireEvent.click(btn);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("renders squircle mode with dual clip-path and inset SVG border", () => {
    const { container } = render(
      <StatCard
        shape="squircle"
        squircleStyle="z-squircle"
        borderColor="#f59e0b"
        data-testid="sq-card"
      >
        Squircle
      </StatCard>
    );

    const card = screen.getByTestId("sq-card");
    expect(card.getAttribute("data-squircle")).toBe("true");
    expect(card.style.clipPath).toContain("path(");
    expect(container.querySelector("svg path")).toBeTruthy();
  });

  it("renders trend, icon, sparkline, skeleton, and noscript fallback", () => {
    const { container } = render(
      <div>
        <StatCardNoScript />
        <StatCard variant="glass" dark>
          <StatCardIcon>★</StatCardIcon>
          <StatCardTrend current={120} previous={100} />
          <StatCardSparkline data={[5, 10, 8, 16]} />
          <StatCardSkeleton data-testid="skel" />
        </StatCard>
      </div>
    );

    expect(screen.getByText("+20%")).toBeTruthy();
    expect(screen.getByTestId("skel").getAttribute("aria-busy")).toBe("true");
    expect(container.querySelector("polyline")).toBeTruthy();
    expect(container.querySelector("noscript")).toBeTruthy();
  });
});
