import { describe, expect, it } from "vitest";
import {
  initGlobalStatCardObserver,
  registerStatCards,
} from "../src/vanilla";

describe("Vanilla StatCard exports", () => {
  it("registers <stat-card-row> and <stat-card> custom elements", () => {
    registerStatCards();
    expect(customElements.get("stat-card-row")).toBeDefined();
    expect(customElements.get("stat-card")).toBeDefined();

    const row = document.createElement("stat-card-row");
    const card = document.createElement("stat-card");
    card.setAttribute("shape", "squircle");
    card.setAttribute("squircle-style", "apple");
    row.appendChild(card);
    document.body.appendChild(row);

    expect(card.style.clipPath).toContain("path(");
    row.remove();
  });

  it("applies squircle clip-path via initGlobalStatCardObserver", () => {
    const el = document.createElement("div");
    el.setAttribute("data-stat-squircle", "");
    el.dataset.squircleStyle = "z-squircle";
    document.body.appendChild(el);

    const stop = initGlobalStatCardObserver();
    expect(el.style.clipPath).toContain("path(");
    stop();
    el.remove();
  });
});
