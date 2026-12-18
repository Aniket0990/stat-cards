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

> **Lightweight, customizable header stat cards for React, Next.js, and Tailwind CSS.**
> Zero runtime dependencies, full TypeScript support, and crisp hover transitions.

![npm](https://img.shields.io/npm/v/%40aniketshelke%2Fstat-cards?color=blue)
![license](https://img.shields.io/badge/License-MIT-green)
![TypeScript](https://img.shields.io/badge/TypeScript-Ready-007ACC)
![Author](https://img.shields.io/badge/Created%20by-Aniket%20Shelke-orange)

---

## Quick Start

### 1. Install

```bash
npm install @aniketshelke/stat-cards
# or
yarn add @aniketshelke/stat-cards
# or
pnpm add @aniketshelke/stat-cards
```

### 2. Use in React / Next.js

```tsx
import { StatCard, StatCardRow } from "@aniketshelke/stat-cards";

export default function HeaderStats() {
  return (
    <StatCardRow>
      <StatCard
        className="bg-gradient-to-br from-[#d64e3c] to-[#dd2109] text-white"
        onClick={() => console.log("Overdue clicked")}
      >
        <span className="text-xs font-semibold uppercase">Overdue</span>
        <span className="text-2xl font-bold">4</span>
      </StatCard>

      <StatCard
        as="button"
        active
        className="bg-white border border-gray-200 hover:border-[#FFD0A3]"
        onClick={() => console.log("Connections clicked")}
      >
        <span className="text-xs font-semibold uppercase">Connections</span>
        <span className="text-xl font-bold">12</span>
      </StatCard>
    </StatCardRow>
  );
}
```

---

## API Reference

### `<StatCardRow>`

Horizontal scrollable flex container for header stat cards.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `React.ReactNode` | — | One or more `<StatCard>` elements |
| `className` | `string` | `""` | Additional Tailwind / CSS classes |
| `...props` | `HTMLAttributes<HTMLDivElement>` | — | Standard `div` attributes |

### `<StatCard>`

Rounded (`rounded-2xl`) stat card with crisp `duration-75` hover brightness and shadow transitions.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `"div" \| "button"` | `"div"` | Underlying HTML element |
| `active` | `boolean` | `false` | Applies active shadow state |
| `children` | `React.ReactNode` | — | Card content |
| `className` | `string` | `""` | Additional Tailwind / CSS classes (colors, gradients, borders) |
| `...props` | `HTMLAttributes<HTMLElement>` | — | Standard `div` / `button` attributes (e.g., `onClick`) |

---

## Creator & Maintainer

- **Author:** Aniket Shelke
- **GitHub:** https://github.com/Aniket0990/stat-cards
- **npm:** https://www.npmjs.com/package/@aniketshelke/stat-cards

## License

MIT © Aniket Shelke
