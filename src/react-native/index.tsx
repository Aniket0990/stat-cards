import React from "react";
import {
  calculateTrend,
  formatStatNumber,
  resolveCornerRadii,
} from "../core";
import { DARK_VARIANT_TOKENS, LIGHT_VARIANT_TOKENS } from "../core/tokens";
import type {
  CornerPreset,
  CornerRadii,
  FormatStatNumberOptions,
  StatCardVariant,
  TrendDirection,
} from "../core/types";

declare const require: ((id: string) => any) | undefined;

function getReactNative(): Record<string, any> {
  try {
    if (typeof require !== "function") {
      throw new Error("require unavailable");
    }
    return require("react-native");
  } catch {
    throw new Error(
      "@aniketshelke/stat-cards/react-native requires 'react-native' to be installed."
    );
  }
}

export interface StatCardRowNativeProps {
  children: React.ReactNode;
  gap?: number;
  style?: Record<string, any> | Array<Record<string, any>>;
  contentContainerStyle?: Record<string, any> | Array<Record<string, any>>;
}

export function StatCardRow({
  children,
  gap = 8,
  style,
  contentContainerStyle,
}: StatCardRowNativeProps) {
  const { ScrollView } = getReactNative();
  return React.createElement(
    ScrollView,
    {
      horizontal: true,
      showsHorizontalScrollIndicator: false,
      style: [{ width: "100%", marginBottom: 4 }, style],
      contentContainerStyle: [
        {
          flexDirection: "row",
          alignItems: "stretch",
          gap,
          padding: 2,
        },
        contentContainerStyle,
      ],
    },
    children
  );
}

export interface StatCardNativeProps {
  children: React.ReactNode;
  active?: boolean;
  variant?: StatCardVariant;
  dark?: boolean;
  cornerRadius?: number | CornerRadii;
  preset?: CornerPreset;
  onPress?: () => void;
  style?: Record<string, any> | Array<Record<string, any>>;
}

export function StatCard({
  children,
  active = false,
  variant = "default",
  dark = false,
  cornerRadius = 16,
  preset = "uniform",
  onPress,
  style,
}: StatCardNativeProps) {
  const { Pressable, View } = getReactNative();
  const tokens = dark ? DARK_VARIANT_TOKENS[variant] : LIGHT_VARIANT_TOKENS[variant];
  const radii = resolveCornerRadii(cornerRadius, preset);

  const baseStyle: Record<string, any> = {
    minWidth: 150,
    flexGrow: 1,
    paddingVertical: 10,
    paddingHorizontal: 14,
    backgroundColor: tokens.background,
    borderColor: tokens.borderColor,
    borderWidth: 1,
    borderTopLeftRadius: radii.tl,
    borderTopRightRadius: radii.tr,
    borderBottomRightRadius: radii.br,
    borderBottomLeftRadius: radii.bl,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: active ? 4 : 1 },
    shadowOpacity: active ? 0.14 : 0.06,
    shadowRadius: active ? 6 : 2,
    elevation: active ? 4 : 1,
  };

  if (!onPress) {
    return React.createElement(View, { style: [baseStyle, style] }, children);
  }

  return React.createElement(
    Pressable,
    {
      onPress,
      style: ({ pressed }: { pressed: boolean }) => [
        baseStyle,
        pressed ? { opacity: 0.88, transform: [{ scale: 0.99 }] } : null,
        style,
      ],
    },
    children
  );
}

export interface StatCardLabelNativeProps {
  children: React.ReactNode;
  style?: Record<string, any>;
}

export function StatCardLabel({ children, style }: StatCardLabelNativeProps) {
  const { Text } = getReactNative();
  return React.createElement(
    Text,
    {
      style: [
        {
          fontSize: 12,
          fontWeight: "600",
          textTransform: "uppercase",
          opacity: 0.78,
        },
        style,
      ],
    },
    children
  );
}

export interface StatCardValueNativeProps extends FormatStatNumberOptions {
  value?: number | string;
  children?: React.ReactNode;
  style?: Record<string, any>;
}

export function StatCardValue({
  value,
  compact = false,
  decimals = 1,
  prefix = "",
  suffix = "",
  children,
  style,
}: StatCardValueNativeProps) {
  const { Text } = getReactNative();
  const display =
    children !== undefined
      ? children
      : value !== undefined
      ? formatStatNumber(value, { compact, decimals, prefix, suffix })
      : "";

  return React.createElement(
    Text,
    { style: [{ fontSize: 22, fontWeight: "700" }, style] },
    display
  );
}

export interface StatCardTrendNativeProps {
  value?: string | number;
  direction?: TrendDirection;
  current?: number;
  previous?: number;
  style?: Record<string, any>;
}

export function StatCardTrend({
  value,
  direction,
  current,
  previous,
  style,
}: StatCardTrendNativeProps) {
  const { View, Text } = getReactNative();
  const computed =
    current !== undefined && previous !== undefined
      ? calculateTrend(current, previous)
      : null;

  const dir: TrendDirection = direction ?? computed?.direction ?? "neutral";
  const label = value !== undefined ? String(value) : computed?.formatted ?? "0%";
  const colors: Record<TrendDirection, { bg: string; fg: string; arrow: string }> = {
    up: { bg: "rgba(16, 185, 129, 0.14)", fg: "#059669", arrow: "↑" },
    down: { bg: "rgba(239, 68, 68, 0.14)", fg: "#dc2626", arrow: "↓" },
    neutral: { bg: "rgba(148, 163, 184, 0.16)", fg: "#64748b", arrow: "→" },
  };
  const theme = colors[dir];

  return React.createElement(
    View,
    {
      style: [
        {
          paddingHorizontal: 8,
          paddingVertical: 2,
          borderRadius: 9999,
          backgroundColor: theme.bg,
          alignSelf: "flex-start",
        },
        style,
      ],
    },
    React.createElement(
      Text,
      { style: { fontSize: 12, fontWeight: "600", color: theme.fg } },
      `${theme.arrow} ${label}`
    )
  );
}

export * from "../core";
