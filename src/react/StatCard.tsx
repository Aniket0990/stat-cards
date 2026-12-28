import React, { useEffect, useRef, useState } from "react";
import {
  getSquircleClipPath,
  getSquirclePath,
  resolveCornerRadii,
} from "../core/squircle";
import type {
  CornerPreset,
  CornerRadii,
  SquircleStyle,
  StatCardShape,
  StatCardVariant,
} from "../core/types";
import { ensureStatCardStyles } from "./styles";

export interface StatCardProps extends React.HTMLAttributes<HTMLElement> {
  as?: "div" | "button";
  active?: boolean;
  variant?: StatCardVariant;
  dark?: boolean;
  shape?: StatCardShape;
  squircleStyle?: SquircleStyle;
  cornerRadius?: number | CornerRadii;
  cornerSmoothing?: number;
  preset?: CornerPreset;
  borderColor?: string;
  borderWidth?: number;
  type?: "button" | "submit" | "reset";
  children: React.ReactNode;
}

export function StatCard({
  as = "div",
  active = false,
  variant,
  dark,
  shape = "rounded",
  squircleStyle = "figma",
  cornerRadius = 16,
  cornerSmoothing,
  preset = "uniform",
  borderColor,
  borderWidth = 1,
  type,
  children,
  className = "",
  style,
  ...props
}: StatCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const [size, setSize] = useState<{ width: number; height: number }>({
    width: 220,
    height: 72,
  });

  useEffect(() => {
    ensureStatCardStyles();
  }, []);

  useEffect(() => {
    if (shape !== "squircle") return;
    const el = cardRef.current;
    if (!el) return;

    const update = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setSize({
          width: Math.round(rect.width),
          height: Math.round(rect.height),
        });
      }
    };

    update();

    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(update);
      ro.observe(el);
      return () => ro.disconnect();
    }
  }, [shape]);

  const Tag = as;
  const isSquircle = shape === "squircle";
  const isClickable = as === "button" || typeof props.onClick === "function";

  const squircleClip = isSquircle
    ? getSquircleClipPath({
        width: size.width,
        height: size.height,
        cornerRadius,
        cornerSmoothing,
        squircleStyle,
        preset,
      })
    : undefined;

  const squircleSvgPath =
    isSquircle && borderColor
      ? getSquirclePath({
          width: size.width,
          height: size.height,
          cornerRadius,
          cornerSmoothing,
          squircleStyle,
          preset,
        })
      : undefined;

  const resolvedRadii =
    !isSquircle && (preset !== "uniform" || typeof cornerRadius === "object" || cornerRadius !== 16)
      ? resolveCornerRadii(cornerRadius, preset, size.width, size.height)
      : undefined;

  const roundedBorderRadiusStyle: React.CSSProperties = resolvedRadii
    ? {
        borderTopLeftRadius: `${resolvedRadii.tl}px`,
        borderTopRightRadius: `${resolvedRadii.tr}px`,
        borderBottomRightRadius: `${resolvedRadii.br}px`,
        borderBottomLeftRadius: `${resolvedRadii.bl}px`,
      }
    : {};

  const cardElement = (
    <Tag
      ref={cardRef as any}
      type={as === "button" ? type ?? "button" : undefined}
      data-active={active ? "true" : undefined}
      data-clickable={isClickable ? "true" : undefined}
      data-variant={variant}
      data-dark={dark ? "true" : undefined}
      data-squircle={isSquircle ? "true" : undefined}
      aria-pressed={as === "button" ? active : undefined}
      className={className ? `sc-card ${className}` : "sc-card"}
      style={{
        ...roundedBorderRadiusStyle,
        ...(isSquircle
          ? {
              clipPath: squircleClip,
              WebkitClipPath: squircleClip,
            }
          : {}),
        ...style,
      }}
      {...(props as any)}
    >
      {isSquircle && borderColor && squircleSvgPath ? (
        <svg
          aria-hidden="true"
          width={size.width}
          height={size.height}
          viewBox={`0 0 ${size.width} ${size.height}`}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            pointerEvents: "none",
          }}
        >
          <path
            d={squircleSvgPath}
            fill="none"
            stroke={borderColor}
            strokeWidth={borderWidth * 2}
          />
        </svg>
      ) : null}
      {children}
    </Tag>
  );

  if (isSquircle) {
    return (
      <div
        className="sc-card-wrap"
        data-active={active ? "true" : undefined}
      >
        {cardElement}
      </div>
    );
  }

  return cardElement;
}
