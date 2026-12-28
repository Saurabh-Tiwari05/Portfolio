import { useEffect, useRef } from "react";

import { gsap } from "@/lib/gsap";

// =====================================================
// PERFORMANCE-OPTIMIZED MAGNETIC INTERACTION
// =====================================================

export function useMagnetic<T extends HTMLElement>(strength = 16) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
      () => {
        // =========================================
        // INTERACTION STATE
        // =========================================

        let frameId = 0;

        let active = false;

        let bounds: DOMRect | null = null;

        let pointerX = 0;
        let pointerY = 0;

        // =========================================
        // REUSABLE GSAP TWEENS
        // =========================================

        const moveX = gsap.quickTo(element, "x", {
          duration: 0.4,

          ease: "power3.out",
        });

        const moveY = gsap.quickTo(element, "y", {
          duration: 0.4,

          ease: "power3.out",
        });

        // =========================================
        // UPDATE MAGNETIC POSITION
        // =========================================

        const updatePosition = () => {
          frameId = 0;

          if (!active || !bounds) {
            return;
          }

          const halfWidth = Math.max(bounds.width / 2, 1);

          const halfHeight = Math.max(bounds.height / 2, 1);

          const centerX = bounds.left + halfWidth;

          const centerY = bounds.top + halfHeight;

          const dx = gsap.utils.clamp(-1, 1, (pointerX - centerX) / halfWidth);

          const dy = gsap.utils.clamp(-1, 1, (pointerY - centerY) / halfHeight);

          moveX(dx * strength);

          moveY(dy * strength * 0.6);
        };

        // =========================================
        // POINTER ENTER
        // =========================================

        const handleEnter = (event: PointerEvent) => {
          if (event.pointerType !== "mouse") {
            return;
          }

          active = true;

          const rect = element.getBoundingClientRect();

          const currentX = Number(gsap.getProperty(element, "x")) || 0;

          const currentY = Number(gsap.getProperty(element, "y")) || 0;

          bounds = new DOMRect(
            rect.left - currentX,

            rect.top - currentY,

            rect.width,

            rect.height,
          );

          pointerX = event.clientX;

          pointerY = event.clientY;

          if (!frameId) {
            frameId = requestAnimationFrame(updatePosition);
          }
        };

        // =========================================
        // POINTER MOVE
        // =========================================

        const handleMove = (event: PointerEvent) => {
          if (!active || event.pointerType !== "mouse") {
            return;
          }

          pointerX = event.clientX;

          pointerY = event.clientY;

          if (!frameId) {
            frameId = requestAnimationFrame(updatePosition);
          }
        };

        // =========================================
        // RESET POSITION
        // =========================================

        const handleLeave = () => {
          if (!active && !frameId) {
            return;
          }

          active = false;

          bounds = null;

          if (frameId) {
            cancelAnimationFrame(frameId);

            frameId = 0;
          }

          moveX(0);

          moveY(0);
        };

        // =========================================
        // LOCAL EVENT LISTENERS
        // =========================================

        element.addEventListener("pointerenter", handleEnter);

        element.addEventListener("pointermove", handleMove, { passive: true });

        element.addEventListener("pointerleave", handleLeave);

        element.addEventListener("pointercancel", handleLeave);

        element.addEventListener("blur", handleLeave);

        window.addEventListener("scroll", handleLeave, { passive: true });

        window.addEventListener("resize", handleLeave, { passive: true });

        // =========================================
        // CLEANUP
        // =========================================

        return () => {
          if (frameId) {
            cancelAnimationFrame(frameId);
          }

          element.removeEventListener("pointerenter", handleEnter);

          element.removeEventListener("pointermove", handleMove);

          element.removeEventListener("pointerleave", handleLeave);

          element.removeEventListener("pointercancel", handleLeave);

          element.removeEventListener("blur", handleLeave);

          window.removeEventListener("scroll", handleLeave);

          window.removeEventListener("resize", handleLeave);

          moveX.tween.kill();

          moveY.tween.kill();

          gsap.set(element, {
            x: 0,
            y: 0,
          });
        };
      },
    );

    return () => {
      mm.revert();
    };
  }, [strength]);

  return ref;
}
