```text
███████╗████████╗ █████╗ ████████╗      ██████╗ █████╗ ██████╗ ██████╗ ███████╗
██╔════╝╚══██╔══╝██╔══██╗╚══██╔══╝     ██╔════╝██╔══██╗██╔══██╗██╔══██╗██╔════╝
███████╗   ██║   ███████║   ██║  █████╗██║     ███████║██████╔╝██║  ██║███████╗
╚════██║   ██║   ██╔══██║   ██║  ╚════╝██║     ██╔══██║██╔══██╗██║  ██║╚════██║
███████║   ██║   ██║  ██║   ██║        ╚██████╗██║  ██║██║  ██║██████╔╝███████║
╚══════╝   ╚═╝   ╚═╝  ╚═╝   ╚═╝         ╚═════╝╚═╝  ╚═╝╚═╝  ╚═╝╚═════╝ ╚══════╝
--------------------------------------------------------------------------------
[⚡] PACKAGE    : @aniketshelke/stat-cards
[⚡] CREATED BY : Aniket Shelke
[⚡] GITHUB     : https://github.com/Aniket0990/stat-cards
--------------------------------------------------------------------------------
```

# @aniketshelke/stat-cards

> **Universal Header Stat Cards & Squircle UI Toolkit for Web, Mobile, Desktop, and Canvas.**
> Build responsive KPI/stat card rows with zero runtime dependencies, full TypeScript support, SSR-safe CSS `:hover`, dashboard sub-components, and optional Figma / Apple / Zomato-style squircle corners.

![npm](https://img.shields.io/npm/v/%40aniketshelke%2Fstat-cards?color=blue)
![license](https://img.shields.io/badge/License-MIT-green)
![TypeScript](https://img.shields.io/badge/TypeScript-Ready-007ACC)
![Zero Dependencies](https://img.shields.io/badge/Dependencies-0-brightgreen)
![Author](https://img.shields.io/badge/Created%20by-Aniket%20Shelke-orange)

**Platforms:** `React` | `React Native` | `Next.js` | `Vanilla HTML` | `Tauri` | `Electron` | `Canvas` | `Node.js`

---

## Quick Start (30 Seconds)

### 1. Install

```bash
npm install @aniketshelke/stat-cards
# or
yarn add @aniketshelke/stat-cards
# or
pnpm add @aniketshelke/stat-cards
```

### 2. Use in React / Next.js

Choose between standard rounded cards, Tailwind CSS classes, built-in variants, or squircle shapes:

```tsx
import {
  StatCard,
  StatCardRow,
  StatCardLabel,
  StatCardValue,
  StatCardTrend,
  StatCardSparkline,
} from "@aniketshelke/stat-cards";

export default function HeaderStats() {
  return (
    <StatCardRow>
      {/* Standard Rounded Card with Tailwind CSS */}
      <StatCard
        as="button"
        active
        className="bg-white border border-gray-200 hover:border-amber-300"
        onClick={() => console.log("Revenue clicked")}
      >
        <div>
          <StatCardLabel>Revenue</StatCardLabel>
          <StatCardValue value={12500} compact prefix="$" />
        </div>
        <StatCardTrend current={12500} previous={10000} />
      </StatCard>

      {/* Z-Squircle Card (Zomato / Blinkit style) */}
      <StatCard
        shape="squircle"
        squircleStyle="z-squircle"
        cornerRadius={20}
        borderColor="#f59e0b"
        className="bg-amber-50"
      >
        <div>
          <StatCardLabel>Active Users</StatCardLabel>
          <StatCardValue value={4820} compact />
        </div>
        <StatCardSparkline data={[12, 18, 15, 24, 30]} strokeColor="#d97706" />
      </StatCard>

      {/* Built-in Gradient Variant */}
      <StatCard variant="gradient">
        <div>
          <StatCardLabel>Orders</StatCardLabel>
          <StatCardValue value={1420} compact />
        </div>
        <StatCardTrend value="+18%" direction="up" />
      </StatCard>
    </StatCardRow>
  );
}
```

---

## The 3 Squircle Styles at a Glance

When `shape="squircle"` is enabled on `<StatCard>`, choose the curve style that matches your design:

| Style | `squircleStyle` Prop | Visual Look | Best For |
| --- | --- | --- | --- |
| **Z-Squircle** *(Recommended)* | `"z-squircle"` | Ultra-soft, organic curves (Zomato & Blinkit look) | Modern mobile apps, highlight stat cards, badges |
| **Figma Standard** | `"figma"` *(default)* | 1:1 match with Figma's corner smoothing slider | Design-system fidelity matching Figma mockups |
| **Apple G2** | `"apple"` | Seamless curvature transition with zero visible seam | Hero KPI cards, Apple-grade UI, app icons |

---

## Quick Cheat Sheet: All Corner Shapes & Styling Options

| Shape / Feature | Prop / Usage | Description / Use Case |
| --- | --- | --- |
| **Uniform** | `cornerRadius={16}` `preset="uniform"` | All 4 corners rounded equally *(default)* |
| **Full Pill / Circle** | `preset="pill"` | Automatic pill capsules or circular stat badges |
| **Top Corners** | `preset="top"` | Top-rounded cards, drawers, or header tabs |
| **Bottom Corners** | `preset="bottom"` | Bottom-rounded banners or dropdown cards |
| **Left Edge** | `preset="left"` | Docked sidebar stats or segment buttons |
| **Right Edge** | `preset="right"` | Right-anchored floating stat tabs |
| **Asymmetric Leaf** | `preset="leaf"` | Organic leaf-shaped cards (`tl` + `br` rounded) |
| **Custom Per-Corner** | `cornerRadius={{ tl: 24, tr: 8, br: 24, bl: 8 }}` | Exact control over each corner in `px` |
| **Inset Squircle Border** | `shape="squircle" borderColor="#f59e0b" borderWidth={1.5}` | Clean vector stroke without `clip-path` cutoff |
| **Custom Smoothing** | `cornerSmoothing={0.6}` | Override curve smoothness (`0` to `1`) |
| **Built-in Variants** | `variant="default" \| "outline" \| "glass" \| "gradient"` | Zero-config surface themes |
| **Dark Mode** | `dark` prop or `.dark` parent class | Automatic dark surface & border adaptation |

---

## Platform Setup Guides

### Platform 1: React Native (iOS & Android)

Powered by `@aniketshelke/stat-cards/react-native`. Works in **Expo** and **Bare React Native**.

```tsx
import {
  StatCardRow,
  StatCard,
  StatCardLabel,
  StatCardValue,
  StatCardTrend,
} from "@aniketshelke/stat-cards/react-native";

export default function MobileStatsScreen() {
  return (
    <StatCardRow gap={10}>
      <StatCard
        variant="default"
        active
        cornerRadius={20}
        onPress={() => console.log("Orders pressed")}
      >
        <StatCardLabel>Orders</StatCardLabel>
        <StatCardValue value={1420} compact />
        <StatCardTrend current={142} previous={120} />
      </StatCard>

      <StatCard variant="gradient" dark preset="leaf" cornerRadius={24}>
        <StatCardLabel>Revenue</StatCardLabel>
        <StatCardValue value={48900} compact prefix="$" />
      </StatCard>
    </StatCardRow>
  );
}
```

---

### Platform 2: Next.js & React (Web Apps)

Works with **Next.js 13/14/15 (App Router & Pages Router)**, **Vite**, **Remix**, and **Astro**.
Hover states use pure CSS `:hover` (no `useState` re-renders).

```tsx
// app/layout.tsx
import { StatCardNoScript } from "@aniketshelke/stat-cards";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <StatCardNoScript />
      </head>
      <body>{children}</body>
    </html>
  );
}
```

**Using plain CSS (without Tailwind):**

```css
/* styles.css */
.overdue-card {
  background: linear-gradient(135deg, #d64e3c, #dd2109);
  color: #ffffff;
}
```

```tsx
<StatCard className="overdue-card" style={{ minWidth: "180px" }}>
  <StatCardLabel>Overdue</StatCardLabel>
  <StatCardValue value={4} />
</StatCard>
```

---

### Platform 3: Vanilla HTML & CSS (Zero React)

Use `<stat-card-row>` and `<stat-card>` Web Components or `initGlobalStatCardObserver()` directly in plain HTML:

```html
<!DOCTYPE html>
<html lang="en">
  <body>
    <!-- Option A: Web Components -->
    <stat-card-row>
      <stat-card shape="squircle" squircle-style="z-squircle" corner-radius="20" active>
        <span>Users</span>
        <strong>12.5K</strong>
      </stat-card>
    </stat-card-row>

    <!-- Option B: Plain div with MutationObserver -->
    <div data-stat-squircle data-squircle-style="apple" data-corner-radius="24">
      Apple G2 Card
    </div>

    <script type="module">
      import {
        registerStatCards,
        initGlobalStatCardObserver,
      } from "@aniketshelke/stat-cards/vanilla";

      registerStatCards();
      initGlobalStatCardObserver();
    </script>
  </body>
</html>
```

---

### Platform 4: Tauri Desktop (macOS, Windows, Linux)

`@aniketshelke/stat-cards` outputs dual `-webkit-clip-path` and `clip-path` styles for native desktop webviews:

```tsx
import { StatCardRow, StatCard, StatCardLabel, StatCardValue } from "@aniketshelke/stat-cards";

export function DesktopHeaderStats() {
  return (
    <StatCardRow data-tauri-drag-region>
      <StatCard shape="squircle" squircleStyle="apple" variant="glass" dark>
        <StatCardLabel>CPU Usage</StatCardLabel>
        <StatCardValue value="24%" />
      </StatCard>
    </StatCardRow>
  );
}
```

---

### Platform 5: Electron Desktop (Chromium + Node)

Works inside frameless or standard Electron `BrowserWindow` views:

```tsx
import { StatCardRow, StatCard, StatCardLabel, StatCardValue } from "@aniketshelke/stat-cards";

export function ElectronStatsBar() {
  return (
    <div style={{ WebkitAppRegion: "no-drag" } as React.CSSProperties}>
      <StatCardRow>
        <StatCard shape="squircle" squircleStyle="figma" variant="outline" dark>
          <StatCardLabel>Sync Queue</StatCardLabel>
          <StatCardValue value={8} />
        </StatCard>
      </StatCardRow>
    </div>
  );
}
```

---

### Platform 6: HTML5 Canvas 2D & Game Graphics

Use `drawSquircleRect` from `@aniketshelke/stat-cards/core` to draw squircle stat cards directly onto an HTML5 `<canvas>`:

```ts
import { drawSquircleRect } from "@aniketshelke/stat-cards/core";

const canvas = document.getElementById("myCanvas") as HTMLCanvasElement;
const ctx = canvas.getContext("2d")!;

ctx.beginPath();
drawSquircleRect(ctx, 20, 20, 240, 100, {
  cornerRadius: 24,
  squircleStyle: "z-squircle",
});
ctx.fillStyle = "#18181b";
ctx.fill();
ctx.lineWidth = 1.5;
ctx.strokeStyle = "rgba(245, 158, 11, 0.6)";
ctx.stroke();
```

---

### Platform 7: Headless Node.js & SVG Export

Generate standalone `.svg` vector files or raw path strings without a browser using `@aniketshelke/stat-cards/core`:

```ts
import fs from "node:fs";
import { getSquirclePath, formatStatNumber } from "@aniketshelke/stat-cards/core";

const width = 320;
const height = 140;
const pathData = getSquirclePath({
  width,
  height,
  cornerRadius: 24,
  squircleStyle: "z-squircle",
});

const label = formatStatNumber(12500, { compact: true, prefix: "$" });
const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
  <path d="${pathData}" fill="#18181b" stroke="#f59e0b" stroke-width="2" />
  <text x="24" y="80" fill="#ffffff" font-size="28" font-weight="bold">${label}</text>
</svg>`.trim();

fs.writeFileSync("stat-card.svg", svg);
```

---

## API Reference

### `<StatCardRow>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `React.ReactNode` | — | One or more `<StatCard>` elements |
| `gap` | `number \| string` | `"0.5rem"` | Space between cards |
| `className` | `string` | `""` | Additional CSS / Tailwind classes |
| `...props` | `HTMLAttributes<HTMLDivElement>` | — | Standard `div` attributes |

### `<StatCard>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `"div" \| "button"` | `"div"` | Underlying HTML element |
| `active` | `boolean` | `false` | Active elevation state + `aria-pressed` on buttons |
| `variant` | `"default" \| "outline" \| "glass" \| "gradient"` | — | Optional built-in surface theme |
| `dark` | `boolean` | `false` | Explicit dark-mode surface override |
| `shape` | `"rounded" \| "squircle"` | `"rounded"` | Corner rendering mode |
| `squircleStyle` | `"figma" \| "z-squircle" \| "apple"` | `"figma"` | Squircle curve profile |
| `cornerRadius` | `number \| { tl, tr, br, bl }` | `16` | Corner radius in `px` |
| `cornerSmoothing` | `number` (`0`–`1`) | — | Custom curve smoothing override |
| `preset` | `"uniform" \| "pill" \| "top" \| "bottom" \| "left" \| "right" \| "leaf"` | `"uniform"` | Corner shape preset |
| `borderColor` | `string` | — | Inset SVG border color when `shape="squircle"` |
| `borderWidth` | `number` | `1` | Inset SVG border stroke width |
| `className` | `string` | `""` | Additional CSS / Tailwind classes |
| `...props` | `HTMLAttributes<HTMLElement>` | — | Standard `div` / `button` attributes |

### Dashboard Sub-Components

| Component | Key Props | Description |
| --- | --- | --- |
| `<StatCardLabel>` | `children`, `style`, `className` | Uppercase metric title |
| `<StatCardValue>` | `value`, `compact`, `decimals`, `prefix`, `suffix` | Formatted stat number (e.g. `12500` → `"$12.5K"`) |
| `<StatCardTrend>` | `value`, `direction` (`"up" \| "down" \| "neutral"`), `current`, `previous` | Auto-computed or manual trend pill (`↑ +20%`) |
| `<StatCardIcon>` | `children` | Non-shrinking icon slot |
| `<StatCardSparkline>` | `data: number[]`, `width`, `height`, `strokeColor`, `strokeWidth` | Pure SVG mini line chart |
| `<StatCardSkeleton>` | `width`, `height` | Animated loading placeholder |
| `<StatCardNoScript>` | — | SSR no-JS fallback `<style>` for squircle cards |

### `/core` Pure Utilities (`@aniketshelke/stat-cards/core`)

- `formatStatNumber(value, options)` — compact or locale-formatted stat numbers.
- `calculateTrend(current, previous)` — returns `{ percentage, formatted, direction }`.
- `buildSparklinePoints(data, width, height, padding)` — generates SVG polyline `points` & `path`.
- `getSquirclePath(params)` / `getSquircleClipPath(params)` — SVG path & CSS `clip-path` strings.
- `computeZSquircleRadius(cornerRadius, maxBudget)` — computes effective Z-Squircle radius.
- `drawSquircleRect(ctx, x, y, width, height, options)` — draws squircle directly on Canvas 2D.

---

## FAQ & Quick Tips

**1. Why do normal CSS `border` and `box-shadow` get clipped when `shape="squircle"` is used?**
CSS `clip-path` cuts off everything outside the squircle boundary. `<StatCard>` solves this automatically by rendering an inset `<svg>` stroke when `borderColor` is passed and wrapping squircle cards in a `filter: drop-shadow(...)` container.

**2. Can I use this with plain JavaScript and normal CSS (without Tailwind or TypeScript)?**
Yes. All layout, variants, and transitions work with plain CSS classes (`className`) or inline `style` objects, and compiled JS (`ESM` + `CJS`) is included.

**3. Is it safe for Next.js App Router / SSR?**
Yes. Hover and active states use pure CSS `:hover` / `[data-active="true"]` instead of `useState` mouse handlers, and `<StatCardNoScript />` provides a graceful fallback if JS is disabled.

---

## Creator & Maintainer

- **Author:** Aniket Shelke
- **GitHub:** https://github.com/Aniket0990/stat-cards
- **npm:** https://www.npmjs.com/package/@aniketshelke/stat-cards

## License

MIT © Aniket Shelke

---

**Keywords:** `stat-cards` `react` `react-native` `nextjs` `squircle` `tailwind` `dashboard` `kpi` `ui` `typescript`
