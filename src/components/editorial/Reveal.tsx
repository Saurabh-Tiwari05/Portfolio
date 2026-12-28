import { useEffect, useRef } from "react";

import { gsap } from "@/lib/gsap";

import { useAppReady } from "@/context/LenisContext";

// =====================================================
// GENERIC SECTION REVEAL
// =====================================================

export function useReveal() {
  const ref = useRef<HTMLDivElement>(null);

  const ready = useAppReady();

  useEffect(() => {
    const root = ref.current;

    if (!root) return;

    // =============================================
    // KEEP CONTENT VISIBLE
    // =============================================

    const elements = Array.from(root.querySelectorAll<HTMLElement>(".reveal"));

    elements.forEach((element) => {
      element.classList.add("visible");
    });

    if (!ready || elements.length === 0) {
      return;
    }

    // =============================================
    // EXCLUDE COMPONENT-SPECIFIC ANIMATIONS
    // =============================================

    const generic = elements.filter(
      (element) =>
        !element.closest("[data-stagger-group], [data-scrub-stagger]") &&
        !element.hasAttribute("data-no-reveal"),
    );

    if (!generic.length) return;

    if (typeof IntersectionObserver === "undefined") {
      return;
    }

    // =============================================
    // RESPONSIVE ANIMATION PREFERENCES
    // =============================================

    const media = gsap.matchMedia();

    const completed = new WeakSet<HTMLElement>();

    media.add(
      {
        desktop: "(min-width: 768px)",

        mobile: "(max-width: 767px)",

        reducedMotion: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        if (context.conditions?.reducedMotion) {
          return;
        }

        const desktop = Boolean(context.conditions?.desktop);

        const activeTweens = new Set<gsap.core.Tween>();

        // =========================================
        // SHARED INTERSECTION OBSERVER
        // =========================================

        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) {
                return;
              }

              const element = entry.target as HTMLElement;

              observer.unobserve(element);

              if (completed.has(element)) {
                return;
              }

              completed.add(element);

              // Do not hide content or change
              // its layout before animation.

              const tween = gsap.fromTo(
                element,
                {
                  y: desktop ? 20 : 10,
                },
                {
                  y: 0,

                  duration: desktop ? 0.6 : 0.35,

                  ease: "power3.out",

                  immediateRender: false,

                  clearProps: "transform",

                  onComplete: () => {
                    activeTweens.delete(tween);
                  },
                },
              );

              activeTweens.add(tween);
            });
          },
          {
            threshold: 0,

            rootMargin: desktop ? "0px 0px -12% 0px" : "0px 0px -6% 0px",
          },
        );

        // =========================================
        // OBSERVE UNANIMATED ELEMENTS
        // =========================================

        generic.forEach((element) => {
          if (!completed.has(element)) {
            observer.observe(element);
          }
        });

        // =========================================
        // CLEANUP
        // =========================================

        return () => {
          observer.disconnect();

          activeTweens.forEach((tween) => {
            tween.revert();
          });

          activeTweens.clear();
        };
      },
    );

    return () => {
      media.revert();
    };
  }, [ready]);

  return ref;
}
