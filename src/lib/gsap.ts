
import gsap from "gsap";

import { ScrollTrigger } from "gsap/ScrollTrigger";

import { TextPlugin } from "gsap/TextPlugin";

// =====================================================
// GSAP PLUGIN REGISTRATION
// =====================================================

gsap.registerPlugin(ScrollTrigger, TextPlugin);

// =====================================================
// GLOBAL ANIMATION CONFIGURATION
// =====================================================

ScrollTrigger.config({
  limitCallbacks: true,
  ignoreMobileResize: true,
});

export const scrollMarkers = false;

// =====================================================
// REDUCED MOTION
// =====================================================

export const isReducedMotion = (): boolean =>
  typeof window !== "undefined" &&
  window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

// =====================================================
// CENTRALIZED SCROLL REFRESH SCHEDULER
// =====================================================

let refreshTimer: number | undefined;

let refreshFrame: number | undefined;

const REFRESH_DELAY = 180;

export function requestScrollRefresh() {
  if (typeof window === "undefined") {
    return;
  }

  if (refreshTimer !== undefined) {
    window.clearTimeout(refreshTimer);
  }

  if (refreshFrame !== undefined) {
    window.cancelAnimationFrame(refreshFrame);

    refreshFrame = undefined;
  }

  refreshTimer = window.setTimeout(() => {
    refreshTimer = undefined;

    refreshFrame = window.requestAnimationFrame(() => {
      refreshFrame = undefined;

      ScrollTrigger.refresh();
    });
  }, REFRESH_DELAY);
}

// =====================================================
// SPLIT TEXT INTO CHARACTERS
// =====================================================

export function splitToChars(
  el: HTMLElement
): HTMLSpanElement[] {
  const text = el.textContent ?? "";

  const fragment = document.createDocumentFragment();

  const chars: HTMLSpanElement[] = [];

  el.setAttribute("aria-label", text);

  Array.from(text).forEach((char) => {
    const span = document.createElement("span");

    span.textContent =
      char === " " ? "\u00A0" : char;

    span.className = "inline-block";

    span.setAttribute("aria-hidden", "true");

    fragment.appendChild(span);

    chars.push(span);
  });

  el.replaceChildren(fragment);

  return chars;
}

// =====================================================
// SPLIT TEXT INTO LINES
// =====================================================

export function splitToLines(
  el: HTMLElement
): HTMLDivElement[] {
  const lines = (
    el.dataset.lines ??
    el.textContent ??
    ""
  ).split("|");

  const fragment = document.createDocumentFragment();

  const wrappers: HTMLDivElement[] = [];

  lines.forEach((line) => {
    const wrap = document.createElement("div");

    wrap.className = "overflow-hidden";

    const inner = document.createElement("div");

    inner.className = "line-inner";

    inner.textContent = line.trim();

    wrap.appendChild(inner);

    fragment.appendChild(wrap);

    wrappers.push(inner);
  });

  el.replaceChildren(fragment);

  return wrappers;
}

// =====================================================
// EXPORTS
// =====================================================

export {
  gsap,
  ScrollTrigger,
  TextPlugin,
};
