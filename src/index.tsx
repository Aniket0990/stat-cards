import React from "react";

export interface StatCardRowProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function StatCardRow({
  children,
  className = "",
  ...props
}: StatCardRowProps) {
  return (
    <div
      className={`flex flex-row items-stretch gap-2 p-0.5 mb-1 overflow-x-auto w-full ${className}`}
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

export function StatCard({
  as = "div",
  active = false,
  children,
  className = "",
  ...props
}: StatCardProps) {
  const Tag = as;
  return (
    <Tag
      className={`flex-1 min-w-[150px] text-left rounded-2xl px-3 py-2 shadow-sm transition-all duration-75 cursor-pointer flex items-center justify-between gap-2 group hover:shadow-lg hover:brightness-110 ${
        active ? "shadow-md" : ""
      } ${className}`}
      {...(props as any)}
    >
      {children}
    </Tag>
  );
}