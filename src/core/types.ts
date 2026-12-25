export type StatCardShape = "rounded" | "squircle";

export type SquircleStyle = "figma" | "z-squircle" | "apple";

export type CornerPreset =
  | "uniform"
  | "pill"
  | "top"
  | "bottom"
  | "left"
  | "right"
  | "leaf";

export type StatCardVariant = "default" | "outline" | "glass" | "gradient";

export type TrendDirection = "up" | "down" | "neutral";

export interface CornerRadii {
  tl?: number;
  tr?: number;
  br?: number;
  bl?: number;
}

export interface SquircleParams {
  width: number;
  height: number;
  cornerRadius?: number | CornerRadii;
  cornerSmoothing?: number;
  squircleStyle?: SquircleStyle;
  preset?: CornerPreset;
}

export interface ResolvedCornerRadii {
  tl: number;
  tr: number;
  br: number;
  bl: number;
}

export interface FormatStatNumberOptions {
  compact?: boolean;
  decimals?: number;
  prefix?: string;
  suffix?: string;
}

export interface TrendResult {
  percentage: number;
  formatted: string;
  direction: TrendDirection;
}
