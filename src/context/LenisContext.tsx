import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

import Lenis from "lenis";

import {
  gsap,
  ScrollTrigger,
  isReducedMotion,
  requestScrollRefresh,
} from "@/lib/gsap";

import { isTouchDevice } from "@/lib/device";

// =====================================================
// CONTEXTS
// =====================================================

const LenisContext = createContext<Lenis | null>(null);

const AppReadyContext = createContext(false);

// =====================================================
// CUSTOM HOOKS
// =====================================================

export function useLenisInstance() {
  return useContext(LenisContext);
}

export function useAppReady() {
  return useContext(AppReadyContext);
}

// =====================================================
// PROVIDER PROPS
// =====================================================

interface LenisProviderProps {
  enabled: boolean;

  onReady?: () => void;

  children: ReactNode;
}

// =====================================================
// LENIS PROVIDER
// =====================================================

export function LenisProvider({
  enabled,
  onReady,
  children,
}: LenisProviderProps) {
  const [lenisInstance, setLenisInstance] = useState<Lenis | null>(null);

  const [appReady, setAppReady] = useState(false);

  const onReadyRef = useRef(onReady);

  const hasAnnouncedReady = useRef(false);

  useEffect(() => {
    onReadyRef.current = onReady;
  }, [onReady]);

  // ===================================================
  // SCROLL ENGINE LIFECYCLE
  // ===================================================

  useEffect(() => {
    let disposed = false;

    let lenis: Lenis | null = null;

    let readyFrame = 0;

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    // =============================================
    // GSAP SYNCHRONIZATION
    // =============================================

    const handleLenisScroll = () => {
      ScrollTrigger.update();
    };

    const ticker = (time: number) => {
      lenis?.raf(time * 1000);
    };

    // =============================================
    // SHARED REFRESH HANDLING
    // =============================================

    const handleLayoutChange = () => {
      if (disposed) return;

      requestScrollRefresh();
    };

    // =============================================
    // SYNCHRONIZE LENIS BEFORE GSAP MEASUREMENTS
    // =============================================

    const handleRefreshInit = () => {
      if (disposed) return;

      lenis?.resize();
    };

    ScrollTrigger.addEventListener("refreshInit", handleRefreshInit);

    // =============================================
    // DESTROY EXISTING LENIS INSTANCE
    // =============================================

    const destroyLenis = () => {
      gsap.ticker.remove(ticker);

      if (!lenis) return;

      lenis.off("scroll", handleLenisScroll);

      lenis.destroy();

      lenis = null;
    };

    // =============================================
    // INITIALIZE SCROLL ENGINE
    // =============================================

    const initialize = () => {
      if (disposed) return;

      destroyLenis();

      const useNativeScroll =
        !enabled || motionPreference.matches || isTouchDevice();

      // Native scrolling for mobile and
      // reduced-motion users.

      if (useNativeScroll) {
        setLenisInstance(null);

        requestScrollRefresh();

        return;
      }

      // Smooth desktop scrolling.

      lenis = new Lenis({
        lerp: 0.12,

        smoothWheel: true,

        wheelMultiplier: 1,

        touchMultiplier: 1.2,

        autoResize: true,

        autoRaf: false,
      });

      lenis.on("scroll", handleLenisScroll);

      gsap.ticker.add(ticker);

      gsap.ticker.lagSmoothing(0);

      setLenisInstance(lenis);

      requestScrollRefresh();
    };

    // =============================================
    // INITIAL SETUP
    // =============================================

    initialize();

    // Announce readiness after the initial DOM
    // commit without forcing a synchronous refresh.

    readyFrame = window.requestAnimationFrame(() => {
      readyFrame = 0;

      if (disposed) return;

      setAppReady(true);

      if (!hasAnnouncedReady.current) {
        hasAnnouncedReady.current = true;

        onReadyRef.current?.();

        window.dispatchEvent(new CustomEvent("app-ready"));
      }

      requestScrollRefresh();
    });

    // =============================================
    // FONT LOADING
    // =============================================

    const fonts = document.fonts;

    if (fonts) {
      fonts.ready.then(() => {
        if (!disposed) {
          requestScrollRefresh();
        }
      });

      // Important for asynchronously loaded fonts.

      fonts.addEventListener("loadingdone", handleLayoutChange);

      fonts.addEventListener("loadingerror", handleLayoutChange);
    }

    // =============================================
    // GLOBAL EVENTS
    // =============================================

    window.addEventListener("resize", handleLayoutChange, { passive: true });

    window.addEventListener("load", handleLayoutChange);

    motionPreference.addEventListener("change", initialize);

    // =============================================
    // COMPLETE CLEANUP
    // =============================================

    return () => {
      disposed = true;

      if (readyFrame) {
        window.cancelAnimationFrame(readyFrame);
      }

      window.removeEventListener("resize", handleLayoutChange);

      window.removeEventListener("load", handleLayoutChange);

      motionPreference.removeEventListener("change", initialize);

      fonts?.removeEventListener("loadingdone", handleLayoutChange);

      fonts?.removeEventListener("loadingerror", handleLayoutChange);

      ScrollTrigger.removeEventListener("refreshInit", handleRefreshInit);

      destroyLenis();
    };
  }, [enabled]);

  return (
    <LenisContext.Provider value={lenisInstance}>
      <AppReadyContext.Provider value={appReady}>
        {children}
      </AppReadyContext.Provider>
    </LenisContext.Provider>
  );
}

// =====================================================
// REFRESH AFTER DYNAMIC CONTENT CHANGES
// =====================================================

export function useScrollRefresh(deps: unknown[] = []) {
  useEffect(() => {
    requestScrollRefresh();
  }, deps);
}

// =====================================================
// SCROLL TO SECTION
// =====================================================

export function scrollToTarget(
  lenis: Lenis | null,
  target: string,
  offset = -80,
) {
  let element: HTMLElement | null = null;

  try {
    element = document.querySelector<HTMLElement>(target);
  } catch {
    return;
  }

  if (!element) return;

  const reducedMotion = isReducedMotion();

  // =============================================
  // NATIVE SCROLLING
  // =============================================

  if (!lenis || reducedMotion) {
    const top = element.getBoundingClientRect().top + window.scrollY + offset;

    window.scrollTo({
      top: Math.max(0, top),

      behavior: reducedMotion ? "instant" : "smooth",
    });

    return;
  }

  // =============================================
  // DESKTOP SMOOTH SCROLLING
  // =============================================

  lenis.scrollTo(element, {
    offset,

    duration: 1.2,

    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  });
}
