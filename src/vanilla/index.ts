import { getSquircleClipPath } from "../core/squircle";
import type { CornerPreset, SquircleStyle } from "../core/types";

export * from "../core";

const BaseHTMLElement: typeof HTMLElement =
  typeof HTMLElement !== "undefined"
    ? HTMLElement
    : (class {} as unknown as typeof HTMLElement);

/**
 * Custom Web Component `<stat-card-row>` for Vanilla HTML, Vue, Svelte, or Angular.
 */
export class StatCardRowElement extends BaseHTMLElement {
  connectedCallback(): void {
    this.style.display = "flex";
    this.style.flexDirection = "row";
    this.style.alignItems = "stretch";
    this.style.gap = this.getAttribute("gap") || "0.5rem";
    this.style.padding = "0.125rem";
    this.style.marginBottom = "0.25rem";
    this.style.overflowX = "auto";
    this.style.width = "100%";
  }
}

/**
 * Custom Web Component `<stat-card>` for Vanilla HTML, Vue, Svelte, or Angular.
 * Supports `shape="rounded" | "squircle"`, `squircle-style="figma" | "z-squircle" | "apple"`,
 * `corner-radius`, `preset`, and `active`.
 */
export class StatCardElement extends BaseHTMLElement {
  private _ro: ResizeObserver | null = null;

  static get observedAttributes(): string[] {
    return ["shape", "squircle-style", "corner-radius", "preset", "active"];
  }

  connectedCallback(): void {
    this.applyBaseStyles();
    this.updateShape();

    if (typeof ResizeObserver !== "undefined") {
      this._ro = new ResizeObserver(() => this.updateShape());
      this._ro.observe(this);
    }
  }

  disconnectedCallback(): void {
    this._ro?.disconnect();
    this._ro = null;
  }

  attributeChangedCallback(): void {
    this.applyBaseStyles();
    this.updateShape();
  }

  private applyBaseStyles(): void {
    const active = this.hasAttribute("active");
    if (this.parentElement?.tagName === "STAT-CARD-ROW") {
      this.style.flex = "1 1 0%";
      this.style.minWidth = "150px";
    }
    const isClickable =
      this.hasAttribute("clickable") ||
      this.hasAttribute("onclick") ||
      this.getAttribute("role") === "button";
    this.style.padding = "0.5rem 0.75rem";
    this.style.cursor = isClickable ? "pointer" : "";
    this.style.boxSizing = "border-box";
    this.style.transition = "all 75ms cubic-bezier(0.4, 0, 0.2, 1)";
    this.style.boxShadow = active
      ? "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)"
      : "0 1px 2px 0 rgba(0, 0, 0, 0.05)";
  }

  private updateShape(): void {
    const shape = this.getAttribute("shape") || "rounded";
    const radius = Number(this.getAttribute("corner-radius") || "16");

    if (shape !== "squircle") {
      this.style.borderRadius = `${radius}px`;
      this.style.clipPath = "";
      (this.style as any).webkitClipPath = "";
      return;
    }

    const rect = this.getBoundingClientRect();
    const width = rect.width > 0 ? Math.round(rect.width) : 220;
    const height = rect.height > 0 ? Math.round(rect.height) : 72;
    const squircleStyle = (this.getAttribute("squircle-style") || "figma") as SquircleStyle;
    const preset = (this.getAttribute("preset") || "uniform") as CornerPreset;

    const clip = getSquircleClipPath({
      width,
      height,
      cornerRadius: radius,
      squircleStyle,
      preset,
    });

    this.style.borderRadius = "0";
    this.style.clipPath = clip;
    (this.style as any).webkitClipPath = clip;
  }
}

/**
 * Registers `<stat-card-row>` and `<stat-card>` custom elements in the browser.
 */
export function registerStatCards(): void {
  if (typeof customElements === "undefined") return;
  if (!customElements.get("stat-card-row")) {
    customElements.define("stat-card-row", StatCardRowElement);
  }
  if (!customElements.get("stat-card")) {
    customElements.define("stat-card", StatCardElement);
  }
}

/**
 * Applies squircle clip-paths to any plain HTML elements matching `[data-stat-squircle]`,
 * and watches the DOM for newly added elements via MutationObserver.
 */
export function initGlobalStatCardObserver(): () => void {
  if (typeof document === "undefined") return () => {};

  const applyToElement = (el: HTMLElement) => {
    const rect = el.getBoundingClientRect();
    const width = rect.width > 0 ? Math.round(rect.width) : 220;
    const height = rect.height > 0 ? Math.round(rect.height) : 72;
    const radius = Number(el.dataset.cornerRadius || "16");
    const style = (el.dataset.squircleStyle || "figma") as SquircleStyle;
    const preset = (el.dataset.preset || "uniform") as CornerPreset;

    const clip = getSquircleClipPath({
      width,
      height,
      cornerRadius: radius,
      squircleStyle: style,
      preset,
    });
    el.style.clipPath = clip;
    (el.style as any).webkitClipPath = clip;
  };

  const scan = () => {
    document
      .querySelectorAll<HTMLElement>("[data-stat-squircle]")
      .forEach(applyToElement);
  };

  scan();

  if (typeof MutationObserver === "undefined") {
    return () => {};
  }

  const observer = new MutationObserver(() => scan());
  observer.observe(document.body, { childList: true, subtree: true });
  return () => observer.disconnect();
}
