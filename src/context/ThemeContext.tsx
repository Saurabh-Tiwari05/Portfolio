import {
  createContext,
  useContext,
  useLayoutEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

// =============================================
// THEME TYPES
// =============================================

export type Theme = "plum" | "dark" | "sage";

const STORAGE_KEY = "portfolio-theme";

// =============================================
// THEME CONFIGURATION
// =============================================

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
    color: "#17181D",
    description: "Dark engineering",
  },

  sage: {
    name: "Botanical Sage",
    image: "images/saurabh/hero-portrait-3.webp",
    color: "#A8C38B",
    description: "Natural editorial",
  },
} as const;

// =============================================
// CONTEXT INTERFACE
// =============================================

interface ThemeContextValue {
  theme: Theme;

  setTheme: (theme: Theme) => void;

  profileImage: string;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

// =============================================
// THEME VALIDATION
// =============================================

function isTheme(value: unknown): value is Theme {
  return value === "plum" || value === "dark" || value === "sage";
}

// =============================================
// ASSET URL RESOLUTION
// =============================================

function resolveImagePath(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;
}

// =============================================
// RESTORE SAVED THEME
// =============================================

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

// =============================================
// THEME PROVIDER
// =============================================

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  // ===========================================
  // APPLY THEME & SAVE PREFERENCE
  // ===========================================

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;

    // Update supported mobile browser chrome
    // to match the selected appearance.

    const themeMeta = document.querySelector('meta[name="theme-color"]');

    themeMeta?.setAttribute("content", THEMES[theme].color);

    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Theme switching works without storage.
    }
  }, [theme]);

  // ===========================================
  // MEMOIZED CONTEXT VALUE
  //
  // Only the selected portrait is requested.
  // Alternative portraits load when selected.
  // ===========================================

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      setTheme,
      profileImage: resolveImagePath(THEMES[theme].image),
    }),
    [theme],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

// =============================================
// CUSTOM THEME HOOK
// =============================================

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }

  return context;
}
