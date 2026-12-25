import React, { useEffect } from "react";
import { ensureStatCardStyles } from "./styles";

export interface StatCardRowProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  gap?: number | string;
}

export function StatCardRow({
  children,
  className = "",
  style,
  gap,
  ...props
}: StatCardRowProps) {
  useEffect(() => {
    ensureStatCardStyles();
  }, []);

  return (
    <div
      className={className ? `sc-row ${className}` : "sc-row"}
      style={{
        ...(gap !== undefined ? { gap } : {}),
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
}
