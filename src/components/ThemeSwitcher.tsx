import { useEffect, useRef, useState } from "react";
import { FaCheck, FaChevronDown } from "react-icons/fa";

import { THEMES, useTheme, type Theme } from "@/context/ThemeContext";

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  const [open, setOpen] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleOutside = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handleOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative shrink-0">
      <button
        ref={buttonRef}
        type="button"
        aria-label="Change website theme"
        aria-expanded={open}
        aria-controls="theme-options"
        onClick={() => setOpen((value) => !value)}
        className="inline-flex min-h-[40px] items-center
          justify-center gap-2 rounded-full border
          border-accent/30 bg-bg-card px-3 py-2
          text-text-dark transition-colors
          hover:border-accent focus-visible:ring-2
          focus-visible:ring-accent"
      >
        <span
          className="h-3.5 w-3.5 rounded-full border border-accent/30"
          style={{ backgroundColor: THEMES[theme].color }}
        />

        <span className="hidden sm:inline font-mono text-[0.66rem] font-bold">
          THEME
        </span>

        <FaChevronDown
          size={9}
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div
          id="theme-options"
          role="group"
          aria-label="Available themes"
          className="absolute right-0 top-full z-[950]
            mt-3 w-[220px] rounded-2xl border
            border-accent/25 bg-bg-card p-2
            shadow-2xl"
        >
          <p className="px-3 py-2 font-mono text-[0.60rem] tracking-widest text-text-muted">
            SELECT APPEARANCE
          </p>

          {(Object.keys(THEMES) as Theme[]).map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={theme === key}
              onClick={(event) => {
                const rect = event.currentTarget.getBoundingClientRect();

                setTheme(key, {
                  x: rect.left + rect.width / 2,
                  y: rect.top + rect.height / 2,
                });
              }}
              className={`flex w-full items-center gap-3
                rounded-xl px-3 py-3 text-left
                transition-colors ${
                  theme === key ? "bg-accent/15" : "hover:bg-accent/10"
                }`}
            >
              <span
                className="h-8 w-8 shrink-0 rounded-full border border-accent/25"
                style={{
                  backgroundColor: THEMES[key].color,
                }}
              />

              <span className="min-w-0 flex-1">
                <span className="block text-[0.80rem] font-bold text-text-dark">
                  {THEMES[key].name}
                </span>

                <span className="block text-[0.65rem] text-text-muted">
                  {THEMES[key].description}
                </span>
              </span>

              {theme === key && (
                <FaCheck size={12} className="text-accent-burgundy" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
