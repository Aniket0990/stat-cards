import React, { useState } from "react";

export interface StatCardRowProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

const baseRowStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "row",
  alignItems: "stretch",
  gap: "0.5rem",
  padding: "0.125rem",
  marginBottom: "0.25rem",
  overflowX: "auto",
  width: "100%",
};

export function StatCardRow({
  children,
  className = "",
  style,
  ...props
}: StatCardRowProps) {
  return (
    <div
      className={className}
      style={{ ...baseRowStyle, ...style }}
      {...props}
    >
      {children}
    </div>
  );
}

export interface StatCardProps extends React.HTMLAttributes<HTMLElement> {
  as?: "div" | "button";
  active?: boolean;
  children: React.ReactNode;
}

const baseCardStyle: React.CSSProperties = {
  flex: "1 1 0%",
  minWidth: "150px",
  textAlign: "left",
  borderRadius: "1rem",
  padding: "0.5rem 0.75rem",
  boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
  transition: "all 75ms cubic-bezier(0.4, 0, 0.2, 1)",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "0.5rem",
};

export function StatCard({
  as = "div",
  active = false,
  children,
  className = "",
  style,
  onMouseEnter,
  onMouseLeave,
  ...props
}: StatCardProps) {
  const [hovered, setHovered] = useState(false);
  const Tag = as;

  const dynamicStyle: React.CSSProperties = {
    ...baseCardStyle,
    ...(active
      ? { boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)" }
      : {}),
    ...(hovered
      ? {
          filter: "brightness(1.1)",
          boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)",
        }
      : {}),
    ...style,
  };

  return (
    <Tag
      className={className}
      style={dynamicStyle}
      onMouseEnter={(e: React.MouseEvent<HTMLElement>) => {
        setHovered(true);
        onMouseEnter?.(e);
      }}
      onMouseLeave={(e: React.MouseEvent<HTMLElement>) => {
        setHovered(false);
        onMouseLeave?.(e);
      }}
      {...(props as any)}
    >
      {children}
    </Tag>
  );
}
