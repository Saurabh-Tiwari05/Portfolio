import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { flushSync } from "react-dom";

// =====================================================
// THEME TYPES
// =====================================================

export type Theme = "plum" | "dark" | "sage";

type TransitionOrigin = {
  x: number;
  y: number;
};

const STORAGE_KEY = "portfolio-theme";

const TRANSITION_DURATION = 750;

// =====================================================
// THEME CONFIGURATION
// =====================================================

export const THEMES = {
  plum: {
    name: "Royal Plum",
    image: "images/saurabh/hero-portrait-1.webp",
    color: "#602C50",
    description: "Luxury editorial",
  },

  dark: {
    name: "Obsidian",
    image: "images/saurabh/hero-portrait-2.webp",
    color: "#0C0D10",
    description: "Cinematic dark engineering",
  },

  sage: {
    name: "Botanical Sage",
    image: "images/saurabh/hero-portrait-3.webp",
    color: "#A8C38B",
    description: "Natural editorial",
  },
} as const;

// =====================================================
// CONTEXT INTERFACE
// =====================================================

interface ThemeContextValue {
  theme: Theme;

  setTheme: (theme: Theme, origin?: TransitionOrigin) => void;

  profileImage: string;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

// =====================================================
// THEME VALIDATION
// =====================================================

function isTheme(value: unknown): value is Theme {
  return value === "plum" || value === "dark" || value === "sage";
}

// =====================================================
// ASSET URL RESOLUTION
// =====================================================

function resolveImagePath(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;
}

// =====================================================
// RESTORE SAVED THEME
// =====================================================

function getInitialTheme(): Theme {
  if (typeof window === "undefined") {
    return "plum";
  }

  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (isTheme(saved)) {
      return saved;
    }
  } catch {
    // Storage may be unavailable.
  }

  return "plum";
}

// =====================================================
// THEME PROVIDER
// =====================================================

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, updateTheme] = useState<Theme>(getInitialTheme);

  const transitioningRef = useRef(false);

  // ===================================================
  // APPLY THEME & SAVE PREFERENCE
  // ===================================================

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;

    const themeMeta = document.querySelector('meta[name="theme-color"]');

    themeMeta?.setAttribute("content", THEMES[theme].color);

    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Theme switching works without storage.
    }
  }, [theme]);

  // ===================================================
  // CINEMATIC THEME TRANSITION
  // ===================================================

  const setTheme = useCallback(
    (nextTheme: Theme, origin?: TransitionOrigin) => {
      if (
        !isTheme(nextTheme) ||
        nextTheme === theme ||
        transitioningRef.current
      ) {
        return;
      }

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      // Normal theme switching on unsupported browsers
      // or when reduced motion is enabled.

      if (reducedMotion || typeof document.startViewTransition !== "function") {
        updateTheme(nextTheme);
        return;
      }

      const root = document.documentElement;

      // Use clicked button coordinates.
      // Fall back to the center of the viewport.

      const x = Math.min(
        window.innerWidth,
        Math.max(0, origin?.x ?? window.innerWidth / 2),
      );

      const y = Math.min(
        window.innerHeight,
        Math.max(0, origin?.y ?? window.innerHeight / 2),
      );

      // Calculate the radius required to cover
      // every corner of the visible viewport.

      const radius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      );

      transitioningRef.current = true;

      root.classList.add("theme-transitioning");

      const cleanup = () => {
        root.classList.remove("theme-transitioning");

        transitioningRef.current = false;
      };

      try {
        const transition = document.startViewTransition(() => {
          // Commit React state and layout effects
          // before capturing the new appearance.

          flushSync(() => {
            updateTheme(nextTheme);
          });
        });

        // Prevent unhandled transition failures.

        void transition.updateCallbackDone.catch(() => {
          updateTheme(nextTheme);
        });

        void transition.ready
          .then(() => {
            root.animate(
              {
                clipPath: [
                  `circle(0px at ${x}px ${y}px)`,
                  `circle(${radius + 2}px at ${x}px ${y}px)`,
                ],
              },
              {
                duration: TRANSITION_DURATION,

                easing: "cubic-bezier(0.22, 1, 0.36, 1)",

                fill: "both",

                pseudoElement: "::view-transition-new(root)",
              },
            );
          })
          .catch(() => {
            // Apply the selected theme normally
            // if the animation cannot run.

            transition.skipTransition();
          });

        void transition.finished.then(cleanup, cleanup);
      } catch {
        cleanup();

        updateTheme(nextTheme);
      }
    },
    [theme],
  );

  // ===================================================
  // MEMOIZED CONTEXT VALUE
  // ===================================================

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,

      setTheme,

      profileImage: resolveImagePath(THEMES[theme].image),
    }),
    [theme, setTheme],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

// =====================================================
// CUSTOM THEME HOOK
// =====================================================

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }

  return context;
}
