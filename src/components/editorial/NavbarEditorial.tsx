import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, isReducedMotion } from "@/lib/gsap";
import { Link } from "react-router-dom";
import { portfolio } from "@/data/portfolio";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";
import {
  HiOutlineCodeBracket,
  HiOutlineSquare3Stack3D,
  HiOutlineAcademicCap,
  HiOutlineTrophy,
  HiOutlineDocumentCheck,
  HiOutlineFolderOpen,
  HiOutlineChevronDown,
  HiOutlineArrowUpRight,
  HiOutlineArrowRight,
} from "react-icons/hi2";

// Navigation content and existing feature availability.
const navigation = [
  {
    label: "Projects",
    href: "#projects",
    description: "Explore my selected work",
    icon: HiOutlineCodeBracket,
    enabled: true,
  },
  {
    label: "Skills & Workflow",
    href: "#process",
    description: "My technical capabilities",
    icon: HiOutlineSquare3Stack3D,
    enabled: true,
  },
  {
    label: "Education",
    href: "#education",
    description: "My academic journey",
    icon: HiOutlineAcademicCap,
    enabled: true,
  },
  {
    label: "Achievements",
    href: "#hackathons",
    description: "Hackathons & competitions",
    icon: HiOutlineTrophy,
    enabled: portfolio.hackathons.length > 0,
  },
  {
    label: "Certifications",
    href: "#certifications",
    description: "Courses & credentials",
    icon: HiOutlineDocumentCheck,
    enabled: portfolio.certifications.length > 0,
  },
].filter((item) => item.enabled);

const focusClass =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent";
const desktopLinkClass = `relative whitespace-nowrap rounded-sm py-2 font-sans text-[0.78rem] font-bold tracking-[0.08em] transition-colors duration-200 motion-reduce:transition-none ${focusClass}`;
const actionMotion =
  "motion-safe:transition-[transform,background-color,border-color,box-shadow] motion-safe:duration-300 motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-[0.97] motion-reduce:transition-none";

export function NavbarEditorial() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [active, setActive] = useState("#hero");
  const [scrolled, setScrolled] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const dropdownPanelRef = useRef<HTMLDivElement>(null);
  const dropdownButtonRef = useRef<HTMLButtonElement>(null);
  const mobileNavRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const hoverTimeoutRef = useRef<number | null>(null);
  const hoverOpenedRef = useRef(false);

  // Track the current section and adjust navbar shadow while scrolling.
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    const ctx = gsap.context(() => {
      ["#hero", ...navigation.map((item) => item.href), "#contact"].forEach(
        (id) => {
          const element = document.getElementById(id.slice(1));
          if (!element) return;
          ScrollTrigger.create({
            trigger: element,
            start: "top 55%",
            end: "bottom 55%",
            onEnter: () => setActive(id),
            onEnterBack: () => setActive(id),
          });
        },
      );
    }, header);
    return () => {
      ctx.revert();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const panel = dropdownPanelRef.current;
    if (!dropdownOpen || !panel || isReducedMotion()) return;
    const animation = gsap.fromTo(
      panel,
      { opacity: 0, y: -8, scale: 0.98 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.22,
        ease: "power3.out",
        clearProps: "opacity,transform",
      },
    );
    return () => {
      animation.kill();
    };
  }, [dropdownOpen]);

  useEffect(() => {
    const panel = mobileNavRef.current;
    if (!mobileOpen || !panel || isReducedMotion()) return;
    const animation = gsap.fromTo(
      panel,
      { opacity: 0, y: -10, scale: 0.98 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.25,
        ease: "power2.out",
        clearProps: "opacity,transform",
      },
    );
    return () => {
      animation.kill();
    };
  }, [mobileOpen]);

  const clearHoverTimeout = () => {
    if (hoverTimeoutRef.current !== null) {
      window.clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
  };

  const closeDropdown = () => {
    clearHoverTimeout();
    hoverOpenedRef.current = false;
    setDropdownOpen(false);
  };

  const handleMouseEnter = () => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches)
      return;
    clearHoverTimeout();
    if (!dropdownOpen) {
      hoverOpenedRef.current = true;
      setDropdownOpen(true);
    }
  };

  const handleMouseLeave = () => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches)
      return;
    clearHoverTimeout();
    hoverTimeoutRef.current = window.setTimeout(() => {
      hoverTimeoutRef.current = null;
      if (
        dropdownRef.current?.contains(document.activeElement) &&
        document.activeElement?.matches(":focus-visible")
      )
        return;
      hoverOpenedRef.current = false;
      setDropdownOpen(false);
    }, 180);
  };

  const handleDropdownClick = () => {
    clearHoverTimeout();
    if (hoverOpenedRef.current) {
      hoverOpenedRef.current = false;
      setDropdownOpen(true);
      return;
    }
    setDropdownOpen((previous) => !previous);
  };

  useEffect(
    () => () => {
      if (hoverTimeoutRef.current !== null)
        window.clearTimeout(hoverTimeoutRef.current);
    },
    [],
  );

  // Dismiss menus outside their boundaries; return focus on Escape.
  useEffect(() => {
    if (!mobileOpen && !dropdownOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (hoverTimeoutRef.current !== null) {
        window.clearTimeout(hoverTimeoutRef.current);
        hoverTimeoutRef.current = null;
      }
      hoverOpenedRef.current = false;
      if (dropdownOpen) {
        setDropdownOpen(false);
        dropdownButtonRef.current?.focus();
      }
      if (mobileOpen) {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const handlePointerDown = (event: PointerEvent) => {
      if (!(event.target instanceof Node)) return;
      if (dropdownOpen && !dropdownRef.current?.contains(event.target)) {
        if (hoverTimeoutRef.current !== null) {
          window.clearTimeout(hoverTimeoutRef.current);
          hoverTimeoutRef.current = null;
        }
        hoverOpenedRef.current = false;
        setDropdownOpen(false);
      }
      if (mobileOpen && !headerRef.current?.contains(event.target))
        setMobileOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [mobileOpen, dropdownOpen]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1280px)");
    const handleChange = () => {
      if (hoverTimeoutRef.current !== null) {
        window.clearTimeout(hoverTimeoutRef.current);
        hoverTimeoutRef.current = null;
      }
      hoverOpenedRef.current = false;
      setMobileOpen(false);
      setDropdownOpen(false);
    };
    desktop.addEventListener("change", handleChange);
    return () => desktop.removeEventListener("change", handleChange);
  }, []);

  const handleNavigation = (href: string) => {
    clearHoverTimeout();
    hoverOpenedRef.current = false;
    setActive(href);
    setMobileOpen(false);
    setDropdownOpen(false);
  };
  const dropdownActive = navigation.some((item) => item.href === active);

  return (
    <header
      ref={headerRef}
      className="pointer-events-none fixed inset-x-0 top-0 z-[900] px-3 pt-3 sm:px-[3vw] sm:pt-4"
    >
      <div className="pointer-events-auto relative mx-auto w-full max-w-[1400px]">
        {/* Frosted capsule: blur lives on the decorative layer, not on the navigation content.
            Keep overflow visible so ThemeSwitcher and Go To menus are never clipped. */}
        <div
          className={`relative flex min-h-[64px] sm:min-h-[72px] items-center justify-between gap-2 sm:gap-3 rounded-full border border-accent/25 px-3 py-2 sm:px-6 sm:py-2.5 xl:px-8 transition-shadow duration-300 motion-reduce:transition-none ${scrolled ? "shadow-[0_12px_36px_rgba(0,0,0,0.20)]" : "shadow-[0_6px_24px_rgba(0,0,0,0.10)]"}`}
        >
          {/* Opaque fallback for browsers without backdrop-filter. */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 rounded-full bg-bg-light supports-[backdrop-filter]:backdrop-blur-[10px] supports-[backdrop-filter]:backdrop-saturate-[1.3] transition-colors duration-300 motion-reduce:transition-none ${"supports-[backdrop-filter]:bg-[rgb(var(--bg-light-rgb)/0.82)]"}`}
          />
          {/* Restrained glass rim and top-edge reflection. */}
          <div
            aria-hidden="true"
            className="
    pointer-events-none
    absolute inset-0
    rounded-full

    bg-bg-light

    supports-[backdrop-filter]:bg-[rgb(var(--bg-light-rgb)/0.82)]
    supports-[backdrop-filter]:backdrop-blur-[10px]
    supports-[backdrop-filter]:backdrop-saturate-[1.3]

    transition-colors duration-300
    motion-reduce:transition-none
  "
          />
          <div className="relative z-10 hidden 2xl:flex shrink-0 items-center gap-2 whitespace-nowrap font-sans text-[0.68rem] font-bold tracking-[0.08em] text-text-muted">
            <span
              aria-hidden="true"
              className="animate-blink text-[0.65rem] text-accent-text motion-reduce:animate-none"
            >
              ●
            </span>
            AI/ML &amp; FULL-STACK DEVELOPER
          </div>
          <a
            href="#hero"
            onClick={() => handleNavigation("#hero")}
            aria-label={`${portfolio.name} — Home`}
            className={`relative z-10 min-w-0 truncate sm:shrink-0 sm:overflow-visible rounded-sm font-serif text-[0.75rem] min-[375px]:text-[0.82rem] sm:text-[1.1rem] xl:text-[1.25rem] font-extrabold tracking-[0.04em] sm:tracking-[0.1em] text-text-dark hover:text-accent-burgundy transition-colors motion-reduce:transition-none ${focusClass}`}
          >
            {portfolio.name.toUpperCase()}
          </a>
          <div className="relative z-10 flex shrink-0 items-center gap-1.5 sm:gap-3 xl:gap-5 2xl:gap-6">
            <nav
              aria-label="Main navigation"
              className="hidden xl:flex items-center gap-5 2xl:gap-6"
            >
              <div
                ref={dropdownRef}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                onBlur={(event) => {
                  if (
                    event.relatedTarget instanceof Node &&
                    !event.currentTarget.contains(event.relatedTarget)
                  )
                    closeDropdown();
                }}
                className="relative"
              >
                <button
                  ref={dropdownButtonRef}
                  type="button"
                  aria-expanded={dropdownOpen}
                  aria-controls={dropdownOpen ? "desktop-go-to" : undefined}
                  onClick={handleDropdownClick}
                  className={`inline-flex min-h-[40px] items-center justify-center gap-2 whitespace-nowrap rounded-full border border-accent/25 px-4 py-2.5 font-sans text-[0.76rem] font-bold tracking-[0.08em] ${actionMotion} ${focusClass} ${dropdownOpen || dropdownActive ? "bg-accent/15 text-accent-burgundy" : "bg-bg-card/50 text-text-dark hover:bg-accent/10 hover:border-accent/50"}`}
                >
                  GO TO{" "}
                  <HiOutlineChevronDown
                    size={14}
                    aria-hidden="true"
                    className={`transition-transform duration-300 motion-reduce:transition-none ${dropdownOpen ? "rotate-180" : ""}`}
                  />
                </button>
                {dropdownOpen && (
                  <div
                    id="desktop-go-to"
                    className="absolute top-full left-1/2 -translate-x-1/2 w-[325px] pt-4"
                  >
                    <div
                      ref={dropdownPanelRef}
                      data-lenis-prevent
                      className="relative max-h-[calc(100dvh-120px)] overflow-y-auto overflow-x-hidden overscroll-contain rounded-[24px] border border-accent/25 bg-bg-light p-3 shadow-[0_18px_55px_rgba(0,0,0,0.20)] origin-top"
                    >
                      <div className="px-3 pt-2 pb-3">
                        <p className="font-mono text-[0.62rem] font-bold tracking-[0.16em] text-accent-text">
                          EXPLORE PORTFOLIO
                        </p>
                      </div>
                      <div className="grid gap-1">
                        {navigation.map((item) => {
                          const Icon = item.icon;
                          const isActive = active === item.href;
                          return (
                            <a
                              key={item.href}
                              href={item.href}
                              aria-current={isActive ? "location" : undefined}
                              onClick={() => handleNavigation(item.href)}
                              className={`group flex items-center gap-3 rounded-xl p-2.5 transition-colors motion-reduce:transition-none ${focusClass} ${isActive ? "bg-accent/15" : "hover:bg-accent/10"}`}
                            >
                              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-accent/15 bg-panel-light text-accent-text transition-colors group-hover:bg-accent/15 motion-reduce:transition-none">
                                <Icon size={20} aria-hidden="true" />
                              </span>
                              <span className="min-w-0 flex-1">
                                <span
                                  className={`block text-[0.82rem] font-bold ${isActive ? "text-accent-burgundy" : "text-text-dark"}`}
                                >
                                  {item.label}
                                </span>
                                <span className="mt-1 block text-[0.67rem] text-text-muted">
                                  {item.description}
                                </span>
                              </span>
                              <HiOutlineArrowUpRight
                                size={14}
                                aria-hidden="true"
                                className="shrink-0 text-accent-text transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none motion-reduce:transition-none"
                              />
                            </a>
                          );
                        })}
                      </div>
                      <div className="mt-3 border-t border-accent/20 pt-3">
                        <Link
                          to="/archive"
                          onClick={closeDropdown}
                          className={`group flex items-center gap-3 rounded-xl bg-panel-light p-3 hover:bg-accent/10 transition-colors motion-reduce:transition-none ${focusClass}`}
                        >
                          <HiOutlineFolderOpen
                            size={21}
                            aria-hidden="true"
                            className="shrink-0 text-accent-text"
                          />
                          <span className="flex-1 text-[0.78rem] font-bold text-text-dark">
                            Complete Archive
                          </span>
                          <HiOutlineArrowRight
                            size={16}
                            aria-hidden="true"
                            className="shrink-0 text-accent-text transition-transform group-hover:translate-x-1 motion-reduce:transform-none motion-reduce:transition-none"
                          />
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <span
                role="link"
                aria-disabled="true"
                title="Services — Coming Soon"
                className="relative inline-flex flex-col items-center justify-center gap-[3px] whitespace-nowrap cursor-not-allowed select-none"
              >
                <span className="font-sans text-[0.78rem] font-bold tracking-[0.08em] text-text-muted">
                  SERVICES
                </span>
                <span className="rounded-full border border-accent/25 bg-accent/10 px-1.5 py-[1px] font-mono text-[0.48rem] font-bold tracking-[0.06em] leading-tight text-accent-text">
                  COMING SOON
                </span>
              </span>
              <a
                href="#contact"
                aria-current={active === "#contact" ? "location" : undefined}
                onClick={() => handleNavigation("#contact")}
                className={`group ${desktopLinkClass} ${active === "#contact" ? "text-accent-burgundy" : "text-text-muted hover:text-text-dark"}`}
              >
                CONTACT
                <span
                  aria-hidden="true"
                  className={`absolute -bottom-0.5 left-1/2 -translate-x-1/2 h-[2px] w-4 rounded-full bg-accent transition-[width,opacity] duration-200 motion-reduce:transition-none ${active === "#contact" ? "opacity-100" : "opacity-0 group-hover:opacity-100 group-hover:w-8"}`}
                />
              </a>
            </nav>
            {portfolio.resumePath && (
              <a
                href={portfolio.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className={`hidden sm:inline-flex min-h-[40px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-primary-button text-primary-button-ink px-[18px] py-2.5 font-sans text-[0.75rem] font-bold tracking-[0.08em] hover:bg-primary-hover hover:shadow-[0_4px_16px_rgb(var(--accent-rgb)/0.22)] group ${actionMotion} ${focusClass}`}
              >
                RESUME{" "}
                <span
                  aria-hidden="true"
                  className="motion-safe:transition-transform motion-safe:group-hover:translate-y-0.5"
                >
                  ↓
                </span>
              </a>
            )}
            <ThemeSwitcher />
            <button
              ref={menuButtonRef}
              type="button"
              aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={mobileOpen}
              aria-controls={mobileOpen ? "mobile-navigation" : undefined}
              onClick={() => {
                closeDropdown();
                setMobileOpen((previous) => !previous);
              }}
              className={`flex xl:hidden min-h-[44px] min-w-[44px] shrink-0 flex-col items-center justify-center gap-[5px] rounded-full bg-transparent border-0 hover:bg-accent/10 transition-colors motion-reduce:transition-none ${focusClass}`}
            >
              <span
                aria-hidden="true"
                className={`block h-0.5 w-[22px] rounded-full bg-text-dark transition-transform motion-reduce:transition-none ${mobileOpen ? "translate-y-[3.5px] rotate-45" : ""}`}
              />
              <span
                aria-hidden="true"
                className={`block h-0.5 w-[22px] rounded-full bg-text-dark transition-transform motion-reduce:transition-none ${mobileOpen ? "-translate-y-[3.5px] -rotate-45" : ""}`}
              />
            </button>
          </div>
        </div>
        {/* Keep the open navigation panel opaque for readability and reliable nested controls. */}
        {mobileOpen && (
          <nav
            ref={mobileNavRef}
            id="mobile-navigation"
            data-lenis-prevent
            aria-label="Mobile navigation"
            className="absolute inset-x-0 top-full mt-3 flex xl:hidden max-h-[calc(100dvh-100px)] sm:max-h-[calc(100dvh-120px)] flex-col gap-1.5 sm:gap-2 overflow-y-auto overflow-x-hidden overscroll-contain rounded-[24px] sm:rounded-[28px] border border-accent/20 bg-bg-light p-3 sm:p-5 shadow-xl"
          >
            <div className="flex shrink-0 items-center gap-2 px-3 py-2">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-accent"
              />
              <span className="font-mono text-[0.65rem] font-bold tracking-widest text-accent-text">
                EXPLORE PORTFOLIO
              </span>
            </div>
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = active === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => handleNavigation(item.href)}
                  className={`flex shrink-0 items-center gap-3 min-h-[44px] rounded-xl px-3 py-2.5 transition-colors motion-reduce:transition-none ${focusClass} ${isActive ? "bg-accent/15 text-accent-burgundy" : "text-text-dark hover:bg-accent/10"}`}
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent/10 text-accent-text">
                    <Icon size={19} aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-bold">
                      {item.label}
                    </span>
                    <span className="mt-0.5 block text-[0.65rem] text-text-muted">
                      {item.description}
                    </span>
                  </span>
                  <HiOutlineArrowUpRight
                    size={15}
                    aria-hidden="true"
                    className="shrink-0 text-accent-text"
                  />
                </a>
              );
            })}
            <Link
              to="/archive"
              onClick={() => setMobileOpen(false)}
              className={`flex shrink-0 items-center gap-3 min-h-[44px] rounded-xl px-3 py-3 bg-panel-light text-text-dark hover:bg-accent/10 ${focusClass}`}
            >
              <HiOutlineFolderOpen
                size={22}
                aria-hidden="true"
                className="shrink-0 text-accent-text"
              />
              <span className="min-w-0 flex-1 text-sm font-bold">
                Complete Archive
              </span>
              <HiOutlineArrowRight
                size={16}
                aria-hidden="true"
                className="shrink-0 text-accent-text"
              />
            </Link>
            <div className="my-2 h-px shrink-0 bg-accent/20" />
            <div
              role="link"
              aria-disabled="true"
              className="flex shrink-0 items-center justify-between gap-3 rounded-xl px-3 py-3 cursor-not-allowed select-none"
            >
              <span className="font-serif text-base font-bold text-text-muted">
                SERVICES
              </span>
              <span className="whitespace-nowrap rounded-full border border-accent/25 bg-accent/10 px-2.5 py-1 font-mono text-[0.58rem] font-bold text-accent-text">
                COMING SOON
              </span>
            </div>
            <a
              href="#contact"
              onClick={() => handleNavigation("#contact")}
              aria-current={active === "#contact" ? "location" : undefined}
              className={`flex shrink-0 min-h-[44px] items-center justify-between rounded-xl px-3 py-3 font-serif text-base font-bold hover:bg-accent/10 ${focusClass} ${active === "#contact" ? "bg-accent/15 text-accent-burgundy" : "text-text-dark"}`}
            >
              CONTACT <HiOutlineArrowRight size={17} aria-hidden="true" />
            </a>
            <div className="my-2 h-px shrink-0 bg-accent/20" />
            {portfolio.resumePath && (
              <a
                href={portfolio.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className={`inline-flex shrink-0 min-h-[44px] self-start items-center justify-center rounded-full bg-primary-button text-primary-button-ink px-5 py-3 font-sans text-[0.78rem] font-bold tracking-[0.08em] hover:bg-primary-hover transition-colors motion-reduce:transition-none ${focusClass}`}
              >
                VIEW RESUME ↓
              </a>
            )}
            <span className="shrink-0 px-3 pt-3 pb-1 font-mono text-[0.65rem] sm:text-[0.70rem] tracking-wider text-text-muted">
              B.TECH CSE · 2028
            </span>
          </nav>
        )}
      </div>
    </header>
  );
}
