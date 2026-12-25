import type { FormatStatNumberOptions, TrendDirection, TrendResult } from "./types";

/**
 * Formats a numeric stat value, optionally using compact notation (e.g. 12500 -> "12.5K").
 */
export function formatStatNumber(
  value: number | string,
  options: FormatStatNumberOptions = {}
): string {
  const { compact = false, decimals = 1, prefix = "", suffix = "" } = options;

  if (typeof value === "string") {
    return `${prefix}${value}${suffix}`;
  }

  if (!Number.isFinite(value)) {
    return `${prefix}0${suffix}`;
  }

  if (!compact) {
    return `${prefix}${value.toLocaleString("en-US")}${suffix}`;
  }

  const abs = Math.abs(value);
  const sign = value < 0 ? "-" : "";

  const tiers: Array<[number, string]> = [
    [1e12, "T"],
    [1e9, "B"],
    [1e6, "M"],
    [1e3, "K"],
  ];

  for (const [threshold, unit] of tiers) {
    if (abs >= threshold) {
      const scaled = (abs / threshold).toFixed(decimals).replace(/\.0+$/, "");
      return `${prefix}${sign}${scaled}${unit}${suffix}`;
    }
  }

  return `${prefix}${value}${suffix}`;
}

/**
 * Computes percentage change and trend direction between current and previous values.
 */
export function calculateTrend(current: number, previous: number): TrendResult {
  if (previous === 0) {
    if (current === 0) {
      return { percentage: 0, formatted: "0%", direction: "neutral" };
    }
    const dir: TrendDirection = current > 0 ? "up" : "down";
    return {
      percentage: current > 0 ? 100 : -100,
      formatted: current > 0 ? "+100%" : "-100%",
      direction: dir,
    };
  }

  const raw = ((current - previous) / Math.abs(previous)) * 100;
  const rounded = Math.round(raw * 10) / 10;
  const direction: TrendDirection =
    rounded > 0 ? "up" : rounded < 0 ? "down" : "neutral";
  const sign = rounded > 0 ? "+" : "";

  return {
    percentage: rounded,
    formatted: `${sign}${rounded}%`,
    direction,
  };
}

/**
 * Converts a numeric series into SVG polyline points and path data for a sparkline.
 */
export function buildSparklinePoints(
  data: number[],
  width = 80,
  height = 24,
  padding = 2
): { points: string; path: string; min: number; max: number } {
  if (!data.length) {
    return { points: "", path: "", min: 0, max: 0 };
  }

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const innerW = Math.max(1, width - padding * 2);
  const innerH = Math.max(1, height - padding * 2);

  const coords = data.map((val, idx) => {
    const x =
      data.length === 1
        ? width / 2
        : padding + (idx / (data.length - 1)) * innerW;
    const y = padding + innerH - ((val - min) / range) * innerH;
    return [Number(x.toFixed(2)), Number(y.toFixed(2))] as const;
  });

  const points = coords.map(([x, y]) => `${x},${y}`).join(" ");
  const path = coords
    .map(([x, y], idx) => `${idx === 0 ? "M" : "L"} ${x} ${y}`)
    .join(" ");

  return { points, path, min, max };
}
