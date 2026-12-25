import type { StatCardVariant } from "./types";

export interface VariantTokens {
  background: string;
  color: string;
  borderColor: string;
  backdropFilter?: string;
}

export const LIGHT_VARIANT_TOKENS: Record<StatCardVariant, VariantTokens> = {
  default: {
    background: "#ffffff",
    color: "#0f172a",
    borderColor: "#e2e8f0",
  },
  outline: {
    background: "transparent",
    color: "#0f172a",
    borderColor: "#cbd5e1",
  },
  glass: {
    background: "rgba(255, 255, 255, 0.72)",
    color: "#0f172a",
    borderColor: "rgba(255, 255, 255, 0.45)",
    backdropFilter: "blur(12px)",
  },
  gradient: {
    background: "linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)",
    color: "#ffffff",
    borderColor: "rgba(255, 255, 255, 0.18)",
  },
};

export const DARK_VARIANT_TOKENS: Record<StatCardVariant, VariantTokens> = {
  default: {
    background: "#18181b",
    color: "#f8fafc",
    borderColor: "#27272a",
  },
  outline: {
    background: "transparent",
    color: "#f8fafc",
    borderColor: "#3f3f46",
  },
  glass: {
    background: "rgba(24, 24, 27, 0.68)",
    color: "#f8fafc",
    borderColor: "rgba(255, 255, 255, 0.14)",
    backdropFilter: "blur(12px)",
  },
  gradient: {
    background: "linear-gradient(135deg, #1d4ed8 0%, #4338ca 100%)",
    color: "#ffffff",
    borderColor: "rgba(255, 255, 255, 0.16)",
  },
};
