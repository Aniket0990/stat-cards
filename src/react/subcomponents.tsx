import React, { useEffect } from "react";
import {
  buildSparklinePoints,
  calculateTrend,
  formatStatNumber,
} from "../core/format";
import type { FormatStatNumberOptions, TrendDirection } from "../core/types";
import { ensureStatCardStyles } from "./styles";

export interface StatCardLabelProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
}

export function StatCardLabel({
  children,
  className = "",
  style,
  ...props
}: StatCardLabelProps) {
  useEffect(() => {
    ensureStatCardStyles();
  }, []);

  return (
    <span
      className={className ? `sc-label ${className}` : "sc-label"}
      style={style}
      {...props}
    >
      {children}
    </span>
  );
}

export interface StatCardValueProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    FormatStatNumberOptions {
  value?: number | string;
  children?: React.ReactNode;
}

export function StatCardValue({
  value,
  compact = false,
  decimals = 1,
  prefix = "",
  suffix = "",
  children,
  className = "",
  style,
  ...props
}: StatCardValueProps) {
  useEffect(() => {
    ensureStatCardStyles();
  }, []);

  const display =
    children !== undefined
      ? children
      : value !== undefined
      ? formatStatNumber(value, { compact, decimals, prefix, suffix })
      : null;

  return (
    <span
      className={className ? `sc-value ${className}` : "sc-value"}
      style={style}
      {...props}
    >
      {display}
    </span>
  );
}

export interface StatCardTrendProps extends React.HTMLAttributes<HTMLSpanElement> {
  value?: string | number;
  direction?: TrendDirection;
  current?: number;
  previous?: number;
}

export function StatCardTrend({
  value,
  direction,
  current,
  previous,
  style,
  ...props
}: StatCardTrendProps) {
  const computed =
    current !== undefined && previous !== undefined
      ? calculateTrend(current, previous)
      : null;

  const resolvedDirection: TrendDirection =
    direction ?? computed?.direction ?? "neutral";
  const resolvedLabel =
    value !== undefined ? String(value) : computed?.formatted ?? "0%";

  const palette: Record<TrendDirection, { bg: string; fg: string; arrow: string }> = {
    up: { bg: "rgba(16, 185, 129, 0.14)", fg: "#059669", arrow: "↑" },
    down: { bg: "rgba(239, 68, 68, 0.14)", fg: "#dc2626", arrow: "↓" },
    neutral: { bg: "rgba(148, 163, 184, 0.16)", fg: "#64748b", arrow: "→" },
  };

  const theme = palette[resolvedDirection];

  return (
    <span
      data-direction={resolvedDirection}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "0.2rem",
        fontSize: "0.75rem",
        fontWeight: 600,
        padding: "0.125rem 0.45rem",
        borderRadius: "9999px",
        backgroundColor: theme.bg,
        color: theme.fg,
        ...style,
      }}
      {...props}
    >
      <span aria-hidden="true">{theme.arrow}</span>
      {resolvedLabel}
    </span>
  );
}

export interface StatCardIconProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
}

export function StatCardIcon({
  children,
  style,
  ...props
}: StatCardIconProps) {
  return (
    <span
      aria-hidden="true"
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        ...style,
      }}
      {...props}
    >
      {children}
    </span>
  );
}

export interface StatCardSparklineProps extends React.SVGAttributes<SVGSVGElement> {
  data: number[];
  width?: number;
  height?: number;
  strokeColor?: string;
  strokeWidth?: number;
}

export function StatCardSparkline({
  data,
  width = 80,
  height = 24,
  strokeColor = "currentColor",
  strokeWidth = 2,
  style,
  ...props
}: StatCardSparklineProps) {
  const { points } = buildSparklinePoints(data, width, height);
  if (!points) return null;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      aria-hidden="true"
      style={{ flexShrink: 0, ...style }}
      {...props}
    >
      <polyline
        fill="none"
        stroke={strokeColor}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  );
}

export interface StatCardSkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  width?: number | string;
  height?: number | string;
}

export function StatCardSkeleton({
  width = "100%",
  height = "1.25rem",
  className = "",
  style,
  ...props
}: StatCardSkeletonProps) {
  return (
    <div
      aria-busy="true"
      className={className ? `sc-skeleton ${className}` : "sc-skeleton"}
      style={{ width, height, ...style }}
      {...props}
    />
  );
}
