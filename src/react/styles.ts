import React from "react";

const STYLE_ID = "aniketshelke-stat-cards-styles";

export const STAT_CARD_CSS = `
@layer base {
  .sc-row {
    display: flex;
    flex-direction: row;
    align-items: stretch;
    gap: 0.5rem;
    padding: 0.125rem;
    margin-bottom: 0.25rem;
    overflow-x: auto;
    width: 100%;
    box-sizing: border-box;
  }
  .sc-row > .sc-card,
  .sc-row > .sc-card-wrap {
    flex: 1 1 0%;
    min-width: 150px;
  }
  .sc-row > .sc-card-wrap {
    display: flex;
  }
  .sc-card-wrap {
    transition: filter 75ms cubic-bezier(0.4, 0, 0.2, 1);
    filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.06));
  }
  .sc-card-wrap:hover {
    filter: drop-shadow(0 10px 15px rgba(0, 0, 0, 0.1));
  }
  .sc-card-wrap[data-active="true"] {
    filter: drop-shadow(0 0 2px rgba(59, 130, 246, 0.6)) drop-shadow(0 4px 8px rgba(0, 0, 0, 0.12));
  }
  .sc-card {
    position: relative;
    border-radius: 1rem;
    padding: 0.5rem 0.75rem;
    box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
    transition: all 75ms cubic-bezier(0.4, 0, 0.2, 1);
    box-sizing: border-box;
    background-clip: padding-box;
  }
  .sc-card[data-clickable="true"],
  button.sc-card {
    cursor: pointer;
  }
  .sc-card[data-variant] {
    border-style: solid;
  }
  .sc-card[data-squircle="true"] {
    box-shadow: none;
    border-radius: 0;
    width: 100%;
  }
  .sc-card[data-active="true"]:not([data-squircle="true"]) {
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1);
  }
  .sc-card:hover:not([data-squircle="true"]) {
    filter: brightness(1.1);
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1);
  }
  .sc-card:focus-visible {
    outline: 2px solid #3b82f6;
    outline-offset: 2px;
  }
  .sc-card[data-variant="default"] {
    background: #ffffff;
    color: #0f172a;
    border-width: 1px;
    border-color: #e2e8f0;
  }
  .sc-card[data-variant="outline"] {
    background: transparent;
    color: #0f172a;
    border-width: 1px;
    border-color: #cbd5e1;
  }
  .sc-card[data-variant="glass"] {
    background: rgba(255, 255, 255, 0.72);
    color: #0f172a;
    border-width: 1px;
    border-color: rgba(255, 255, 255, 0.45);
    backdrop-filter: blur(12px);
  }
  .sc-card[data-variant="gradient"] {
    background: linear-gradient(135deg, #2563eb 0%, #4f46e5 100%);
    color: #ffffff;
    border-width: 1px;
    border-color: rgba(255, 255, 255, 0.18);
  }
  .dark .sc-card[data-variant="default"],
  .sc-card[data-dark="true"][data-variant="default"] {
    background: #18181b;
    color: #f8fafc;
    border-color: #27272a;
  }
  .dark .sc-card[data-variant="outline"],
  .sc-card[data-dark="true"][data-variant="outline"] {
    background: transparent;
    color: #f8fafc;
    border-color: #3f3f46;
  }
  .dark .sc-card[data-variant="glass"],
  .sc-card[data-dark="true"][data-variant="glass"] {
    background: rgba(24, 24, 27, 0.68);
    color: #f8fafc;
    border-color: rgba(255, 255, 255, 0.14);
  }
  .sc-label {
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.025em;
    opacity: 0.78;
  }
  .sc-value {
    font-size: 1.375rem;
    font-weight: 700;
    line-height: 1.2;
  }
  .sc-skeleton {
    animation: sc-pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite;
    background: rgba(148, 163, 184, 0.25);
    border-radius: 0.375rem;
  }
}
@keyframes sc-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.45; }
}
`;

export function ensureStatCardStyles(): void {
  if (typeof document === "undefined") return;
  if (document.getElementById(STYLE_ID)) return;
  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = STAT_CARD_CSS;
  document.head.appendChild(style);
}

/**
 * SSR / No-JS fallback component for Next.js / React layouts.
 * Ensures squircle cards gracefully fall back to rounded corners if JavaScript is disabled.
 */
export function StatCardNoScript() {
  return React.createElement(
    "noscript",
    null,
    React.createElement(
      "style",
      null,
      `.sc-card[data-squircle="true"]{clip-path:none !important;-webkit-clip-path:none !important;border-radius:1rem !important;}`
    )
  );
}
