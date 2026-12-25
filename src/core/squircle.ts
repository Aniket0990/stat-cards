import type {
  CornerPreset,
  CornerRadii,
  ResolvedCornerRadii,
  SquircleParams,
  SquircleStyle,
} from "./types";

/**
 * Computes an effective curve radius for Z-Squircle layouts given a container budget.
 */
export function computeZSquircleRadius(
  cornerRadius: number,
  maxBudget: number
): number {
  if (cornerRadius <= 0 || maxBudget <= 0) return 0;
  return Math.min(cornerRadius * 1.525, maxBudget);
}

/**
 * Resolves per-corner radii from a uniform number or CornerRadii object and preset.
 */
export function resolveCornerRadii(
  cornerRadius: number | CornerRadii = 16,
  preset: CornerPreset = "uniform",
  width = 0,
  height = 0
): ResolvedCornerRadii {
  const maxRadius =
    width > 0 && height > 0 ? Math.min(width, height) / 2 : Number.POSITIVE_INFINITY;

  const clamp = (val: number) => Math.max(0, Math.min(val, maxRadius));

  if (typeof cornerRadius === "object") {
    return {
      tl: clamp(cornerRadius.tl ?? 0),
      tr: clamp(cornerRadius.tr ?? 0),
      br: clamp(cornerRadius.br ?? 0),
      bl: clamp(cornerRadius.bl ?? 0),
    };
  }

  const r = preset === "pill" ? maxRadius : clamp(cornerRadius);

  switch (preset) {
    case "top":
      return { tl: r, tr: r, br: 0, bl: 0 };
    case "bottom":
      return { tl: 0, tr: 0, br: r, bl: r };
    case "left":
      return { tl: r, tr: 0, br: 0, bl: r };
    case "right":
      return { tl: 0, tr: r, br: r, bl: 0 };
    case "leaf":
      return { tl: r, tr: 0, br: r, bl: 0 };
    case "pill":
    case "uniform":
    default:
      return { tl: r, tr: r, br: r, bl: r };
  }
}

function getSmoothingFactor(
  style: SquircleStyle = "figma",
  cornerSmoothing?: number
): number {
  if (typeof cornerSmoothing === "number") {
    return Math.max(0, Math.min(1, cornerSmoothing));
  }
  switch (style) {
    case "z-squircle":
      return 1;
    case "apple":
      return 0.85;
    case "figma":
    default:
      return 0.6;
  }
}

interface CornerCurve {
  arc: number;
  p: number;
  k: number;
}

function computeCornerCurve(
  radius: number,
  maxAdjacent: number,
  smoothing: number,
  style: SquircleStyle
): CornerCurve {
  if (radius <= 0) return { arc: 0, p: 0, k: 0 };
  const styleBoost = style === "z-squircle" ? 0.62 : style === "apple" ? 0.55 : 0.45;
  const p = Math.min(radius * (1 + styleBoost * smoothing), maxAdjacent);
  // Bezier handle ratio: 0.5522847 is a pure circle; higher smoothing pulls handles toward the corner
  const k = radius * (0.5522847 + 0.18 * smoothing);
  return { arc: radius, p, k: Math.min(k, p) };
}

/**
 * Generates an SVG path data string (`d` attribute) for a squircle rectangle.
 */
export function getSquirclePath(params: SquircleParams): string {
  const {
    width,
    height,
    cornerRadius = 16,
    cornerSmoothing,
    squircleStyle = "figma",
    preset = "uniform",
  } = params;

  if (width <= 0 || height <= 0) return "";

  const radii = resolveCornerRadii(cornerRadius, preset, width, height);
  const smoothing = getSmoothingFactor(squircleStyle, cornerSmoothing);

  const halfW = width / 2;
  const halfH = height / 2;

  const tl = computeCornerCurve(radii.tl, Math.min(halfW, halfH), smoothing, squircleStyle);
  const tr = computeCornerCurve(radii.tr, Math.min(halfW, halfH), smoothing, squircleStyle);
  const br = computeCornerCurve(radii.br, Math.min(halfW, halfH), smoothing, squircleStyle);
  const bl = computeCornerCurve(radii.bl, Math.min(halfW, halfH), smoothing, squircleStyle);

  const parts: string[] = [];

  // Start at top edge after top-left corner
  parts.push(`M ${tl.p.toFixed(2)} 0`);

  // Top edge -> Top-right corner
  parts.push(`L ${(width - tr.p).toFixed(2)} 0`);
  if (tr.arc > 0) {
    parts.push(
      `C ${(width - tr.p + tr.k).toFixed(2)} 0 ${width.toFixed(2)} ${(tr.p - tr.k).toFixed(2)} ${width.toFixed(2)} ${tr.p.toFixed(2)}`
    );
  }

  // Right edge -> Bottom-right corner
  parts.push(`L ${width.toFixed(2)} ${(height - br.p).toFixed(2)}`);
  if (br.arc > 0) {
    parts.push(
      `C ${width.toFixed(2)} ${(height - br.p + br.k).toFixed(2)} ${(width - br.p + br.k).toFixed(2)} ${height.toFixed(2)} ${(width - br.p).toFixed(2)} ${height.toFixed(2)}`
    );
  }

  // Bottom edge -> Bottom-left corner
  parts.push(`L ${bl.p.toFixed(2)} ${height.toFixed(2)}`);
  if (bl.arc > 0) {
    parts.push(
      `C ${(bl.p - bl.k).toFixed(2)} ${height.toFixed(2)} 0 ${(height - bl.p + bl.k).toFixed(2)} 0 ${(height - bl.p).toFixed(2)}`
    );
  }

  // Left edge -> Top-left corner
  parts.push(`L 0 ${tl.p.toFixed(2)}`);
  if (tl.arc > 0) {
    parts.push(
      `C 0 ${(tl.p - tl.k).toFixed(2)} ${(tl.p - tl.k).toFixed(2)} 0 ${tl.p.toFixed(2)} 0`
    );
  }

  parts.push("Z");
  return parts.join(" ");
}

/**
 * Returns a CSS `clip-path: path('...')` value for web and desktop webviews (Tauri / Electron).
 */
export function getSquircleClipPath(params: SquircleParams): string {
  const d = getSquirclePath(params);
  return d ? `path('${d}')` : "none";
}

/**
 * Draws a squircle rectangle directly onto an HTML5 Canvas 2D context.
 */
export function drawSquircleRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  options: Omit<SquircleParams, "width" | "height"> = {}
): void {
  const {
    cornerRadius = 16,
    cornerSmoothing,
    squircleStyle = "figma",
    preset = "uniform",
  } = options;

  if (width <= 0 || height <= 0) return;

  const radii = resolveCornerRadii(cornerRadius, preset, width, height);
  const smoothing = getSmoothingFactor(squircleStyle, cornerSmoothing);
  const maxAdj = Math.min(width / 2, height / 2);

  const tl = computeCornerCurve(radii.tl, maxAdj, smoothing, squircleStyle);
  const tr = computeCornerCurve(radii.tr, maxAdj, smoothing, squircleStyle);
  const br = computeCornerCurve(radii.br, maxAdj, smoothing, squircleStyle);
  const bl = computeCornerCurve(radii.bl, maxAdj, smoothing, squircleStyle);

  ctx.moveTo(x + tl.p, y);
  ctx.lineTo(x + width - tr.p, y);
  if (tr.arc > 0) {
    ctx.bezierCurveTo(
      x + width - tr.p + tr.k,
      y,
      x + width,
      y + tr.p - tr.k,
      x + width,
      y + tr.p
    );
  }

  ctx.lineTo(x + width, y + height - br.p);
  if (br.arc > 0) {
    ctx.bezierCurveTo(
      x + width,
      y + height - br.p + br.k,
      x + width - br.p + br.k,
      y + height,
      x + width - br.p,
      y + height
    );
  }

  ctx.lineTo(x + bl.p, y + height);
  if (bl.arc > 0) {
    ctx.bezierCurveTo(
      x + bl.p - bl.k,
      y + height,
      x,
      y + height - bl.p + bl.k,
      x,
      y + height - bl.p
    );
  }

  ctx.lineTo(x, y + tl.p);
  if (tl.arc > 0) {
    ctx.bezierCurveTo(
      x,
      y + tl.p - tl.k,
      x + tl.p - tl.k,
      y,
      x + tl.p,
      y
    );
  }

  ctx.closePath();
}
