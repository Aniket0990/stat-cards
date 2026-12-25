import { describe, expect, it, vi } from "vitest";
import {
  buildSparklinePoints,
  calculateTrend,
  computeZSquircleRadius,
  drawSquircleRect,
  formatStatNumber,
  getSquircleClipPath,
  getSquirclePath,
  resolveCornerRadii,
} from "../src/core";

describe("formatStatNumber", () => {
  it("formats compact numbers", () => {
    expect(formatStatNumber(12500, { compact: true })).toBe("12.5K");
    expect(formatStatNumber(2000000, { compact: true })).toBe("2M");
    expect(formatStatNumber(950, { compact: true })).toBe("950");
    expect(formatStatNumber(1500, { compact: true, prefix: "$", suffix: "+" })).toBe(
      "$1.5K+"
    );
  });

  it("formats standard numbers with locale separators", () => {
    expect(formatStatNumber(12500)).toBe("12,500");
    expect(formatStatNumber("Custom")).toBe("Custom");
  });
});

describe("calculateTrend", () => {
  it("computes up, down, and neutral trends", () => {
    expect(calculateTrend(120, 100)).toEqual({
      percentage: 20,
      formatted: "+20%",
      direction: "up",
    });
    expect(calculateTrend(80, 100)).toEqual({
      percentage: -20,
      formatted: "-20%",
      direction: "down",
    });
    expect(calculateTrend(100, 100)).toEqual({
      percentage: 0,
      formatted: "0%",
      direction: "neutral",
    });
  });
});

describe("buildSparklinePoints", () => {
  it("builds SVG points and path", () => {
    const res = buildSparklinePoints([10, 20, 15, 30], 80, 24);
    expect(res.min).toBe(10);
    expect(res.max).toBe(30);
    expect(res.points.split(" ").length).toBe(4);
    expect(res.path.startsWith("M ")).toBe(true);
  });
});

describe("squircle math", () => {
  it("resolves presets correctly", () => {
    expect(resolveCornerRadii(20, "top", 200, 100)).toEqual({
      tl: 20,
      tr: 20,
      br: 0,
      bl: 0,
    });
    expect(resolveCornerRadii(20, "leaf", 200, 100)).toEqual({
      tl: 20,
      tr: 0,
      br: 20,
      bl: 0,
    });
    expect(resolveCornerRadii(20, "pill", 200, 100)).toEqual({
      tl: 50,
      tr: 50,
      br: 50,
      bl: 50,
    });
  });

  it("computes Z-Squircle radius within budget", () => {
    expect(computeZSquircleRadius(16, 40)).toBeCloseTo(24.4, 1);
    expect(computeZSquircleRadius(30, 40)).toBe(40);
  });

  it("generates valid SVG path and clip-path for all 3 styles", () => {
    for (const squircleStyle of ["figma", "z-squircle", "apple"] as const) {
      const path = getSquirclePath({
        width: 200,
        height: 80,
        cornerRadius: 16,
        squircleStyle,
      });
      expect(path.startsWith("M ")).toBe(true);
      expect(path.endsWith("Z")).toBe(true);
      expect(
        getSquircleClipPath({ width: 200, height: 80, squircleStyle })
      ).toContain("path('M ");
    }
  });

  it("draws onto CanvasRenderingContext2D", () => {
    const ctx = {
      moveTo: vi.fn(),
      lineTo: vi.fn(),
      bezierCurveTo: vi.fn(),
      closePath: vi.fn(),
    } as unknown as CanvasRenderingContext2D;

    drawSquircleRect(ctx, 10, 10, 200, 80, {
      cornerRadius: 16,
      squircleStyle: "z-squircle",
    });

    expect(ctx.moveTo).toHaveBeenCalledTimes(1);
    expect(ctx.bezierCurveTo).toHaveBeenCalledTimes(4);
    expect(ctx.closePath).toHaveBeenCalledTimes(1);
  });
});
