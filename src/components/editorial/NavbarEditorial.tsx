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

// =====================================================
// GO TO NAVIGATION
// =====================================================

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

// =====================================================
// SHARED STYLES
// =====================================================

const focusClass = `
  focus-visible:outline-none
  focus-visible:ring-2
  focus-visible:ring-accent
`;

const desktopLinkClass = `
  relative whitespace-nowrap

  rounded-sm py-2

  font-sans

  text-[0.78rem]
  font-bold
  tracking-[0.08em]

  transition-colors duration-200

  motion-reduce:transition-none

  ${focusClass}
`;

// =====================================================
// MAIN NAVBAR
// =====================================================

export function NavbarEditorial() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const [dropdownOpen, setDropdownOpen] = useState(false);

  const [active, setActive] = useState("#hero");

  const [scrolled, setScrolled] = useState(false);

  // ===================================================
  // ELEMENT REFERENCES
  // ===================================================

  const headerRef = useRef<HTMLElement>(null);

  const glassRef = useRef<HTMLDivElement>(null);

  const dropdownRef = useRef<HTMLDivElement>(null);

  const dropdownPanelRef = useRef<HTMLDivElement>(null);

  const dropdownButtonRef = useRef<HTMLButtonElement>(null);

  const mobileNavRef = useRef<HTMLElement>(null);

  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const hoverTimeoutRef = useRef<number | null>(null);

  const hoverOpenedRef = useRef(false);

  // ===================================================
  // SCROLL & ACTIVE SECTION TRACKING
  // ===================================================

  useEffect(() => {
    const header = headerRef.current;

    if (!header) return;

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });

    const ctx = gsap.context(() => {
      const sectionIds = [
        "#hero",
        ...navigation.map((item) => item.href),
        "#contact",
      ];

      sectionIds.forEach((id) => {
        const element = document.getElementById(id.slice(1));

        if (!element) return;

        ScrollTrigger.create({
          trigger: element,

          start: "top 55%",

          end: "bottom 55%",

          onEnter: () => setActive(id),

          onEnterBack: () => setActive(id),
        });
      });
    }, header);

    return () => {
      ctx.revert();

      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // ===================================================
  // GLASS OPACITY ANIMATION
  // ===================================================

  useEffect(() => {
    const glass = glassRef.current;

    if (!glass) return;

    const opacity = scrolled ? 0.94 : 0.78;

    if (isReducedMotion()) {
      gsap.set(glass, { opacity });
      return;
    }

    const animation = gsap.to(glass, {
      opacity,

      duration: 0.35,

      ease: "power2.out",

      overwrite: "auto",
    });

    return () => {
      animation.kill();
    };
  }, [scrolled]);

  // ===================================================
  // DESKTOP DROPDOWN ANIMATION
  // ===================================================

  useEffect(() => {
    const panel = dropdownPanelRef.current;

    if (!dropdownOpen || !panel || isReducedMotion()) {
      return;
    }

    const animation = gsap.fromTo(
      panel,
      {
        opacity: 0,
        y: -8,
        scale: 0.98,
      },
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

  // ===================================================
  // MOBILE MENU ANIMATION
  // ===================================================

  useEffect(() => {
    const panel = mobileNavRef.current;

    if (!mobileOpen || !panel || isReducedMotion()) {
      return;
    }

    const animation = gsap.fromTo(
      panel,
      {
        opacity: 0,
        y: -10,
        scale: 0.98,
      },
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

  // ===================================================
  // DROPDOWN HOVER HANDLING
  // ===================================================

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
    const canHover = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;

    if (!canHover) return;

    clearHoverTimeout();

    if (!dropdownOpen) {
      hoverOpenedRef.current = true;

      setDropdownOpen(true);
    }
  };

  const handleMouseLeave = () => {
    const canHover = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;

    if (!canHover) return;

    clearHoverTimeout();

    hoverTimeoutRef.current = window.setTimeout(() => {
      hoverTimeoutRef.current = null;

      // Do not interrupt keyboard navigation.

      if (
        dropdownRef.current?.contains(document.activeElement) &&
        document.activeElement?.matches(":focus-visible")
      ) {
        return;
      }

      hoverOpenedRef.current = false;

      setDropdownOpen(false);
    }, 180);
  };

  const handleDropdownClick = () => {
    clearHoverTimeout();

    // The first click after hover-opening
    // should keep the dropdown open.

    if (hoverOpenedRef.current) {
      hoverOpenedRef.current = false;

      setDropdownOpen(true);

      return;
    }

    setDropdownOpen((previous) => !previous);
  };

  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current !== null) {
        window.clearTimeout(hoverTimeoutRef.current);
      }
    };
  }, []);

  // ===================================================
  // OUTSIDE INTERACTION & ESCAPE
  // ===================================================

  useEffect(() => {
    if (!mobileOpen && !dropdownOpen) {
      return;
    }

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
      if (!(event.target instanceof Node)) {
        return;
      }

      if (dropdownOpen && !dropdownRef.current?.contains(event.target)) {
        if (hoverTimeoutRef.current !== null) {
          window.clearTimeout(hoverTimeoutRef.current);

          hoverTimeoutRef.current = null;
        }

        hoverOpenedRef.current = false;

        setDropdownOpen(false);
      }

      if (mobileOpen && !headerRef.current?.contains(event.target)) {
        setMobileOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);

      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [mobileOpen, dropdownOpen]);

  // ===================================================
  // RESPONSIVE MENU HANDLING
  // ===================================================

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

    return () => {
      desktop.removeEventListener("change", handleChange);
    };
  }, []);

  // ===================================================
  // NAVIGATION HELPERS
  // ===================================================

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
      className="
        pointer-events-none

        fixed inset-x-0 top-0
        z-[900]

        px-3 pt-3

        sm:px-[3vw] sm:pt-4
      "
    >
      <div
        className="
          pointer-events-auto

          relative mx-auto

          w-full max-w-[1400px]
        "
      >
        {/* ===========================================
            FLOATING GLASS CAPSULE
            =========================================== */}

        <div
          className={`
            relative flex

            min-h-[64px]
            sm:min-h-[72px]

            items-center justify-between

            gap-2 sm:gap-3

            rounded-full
            border border-accent/20

            px-3 py-2
            sm:px-6 sm:py-2.5
            xl:px-8

            backdrop-blur-[20px]

            transition-shadow duration-300

            motion-reduce:transition-none

            ${
              scrolled
                ? "shadow-[0_10px_35px_rgba(0,0,0,0.12)]"
                : "shadow-[0_5px_22px_rgba(0,0,0,0.05)]"
            }
          `}
        >
          {/* Theme-aware glass background */}

          <div
            ref={glassRef}
            aria-hidden="true"
            className="
              pointer-events-none

              absolute inset-0

              rounded-full

              bg-bg-light
            "
            style={{
              opacity: 0.78,
            }}
          />

          {/* =========================================
              PROFESSIONAL IDENTITY
              ========================================= */}

          <div
            className="
              relative z-10

              hidden 2xl:flex

              shrink-0
              items-center gap-2

              whitespace-nowrap

              font-sans

              text-[0.68rem]
              font-bold
              tracking-[0.08em]

              text-text-muted
            "
          >
            <span
              aria-hidden="true"
              className="
                animate-blink

                text-[0.65rem]
                text-accent-text

                motion-reduce:animate-none
              "
            >
              ●
            </span>
            AI/ML & FULL-STACK DEVELOPER
          </div>

          {/* =========================================
              PERSONAL BRAND NAME
              ========================================= */}

          <a
            href="#hero"
            onClick={() => handleNavigation("#hero")}
            aria-label={`${portfolio.name} — Home`}
            className={`
              relative z-10

              min-w-0

              truncate
              sm:shrink-0
              sm:overflow-visible

              rounded-sm

              font-serif

              text-[0.75rem]
              min-[375px]:text-[0.82rem]
              sm:text-[1.1rem]
              xl:text-[1.25rem]

              font-extrabold

              tracking-[0.04em]
              sm:tracking-[0.1em]

              text-text-dark

              hover:text-accent-burgundy

              transition-colors

              ${focusClass}
            `}
          >
            {portfolio.name.toUpperCase()}
          </a>

          {/* =========================================
              NAVIGATION & ACTIONS
              ========================================= */}

          <div
            className="
              relative z-10

              flex shrink-0 items-center

              gap-1.5 sm:gap-3

              xl:gap-5
              2xl:gap-6
            "
          >
            {/* =======================================
                DESKTOP NAVIGATION
                ======================================= */}

            <nav
              aria-label="Main navigation"
              className="
                hidden xl:flex

                items-center

                gap-5 2xl:gap-6
              "
            >
              {/* =====================================
                  GO TO DROPDOWN
                  ===================================== */}

              <div
                ref={dropdownRef}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                onBlur={(event) => {
                  if (
                    event.relatedTarget instanceof Node &&
                    !event.currentTarget.contains(event.relatedTarget)
                  ) {
                    closeDropdown();
                  }
                }}
                className="relative"
              >
                {/* Dropdown trigger */}

                <button
                  ref={dropdownButtonRef}
                  type="button"
                  aria-expanded={dropdownOpen}
                  aria-controls={dropdownOpen ? "desktop-go-to" : undefined}
                  onClick={handleDropdownClick}
                  className={`
                    inline-flex min-h-[40px]

                    items-center justify-center
                    gap-2

                    whitespace-nowrap

                    rounded-full
                    border border-accent/25

                    px-4 py-2.5

                    font-sans

                    text-[0.76rem]
                    font-bold
                    tracking-[0.08em]

                    transition-colors

                    ${focusClass}

                    ${
                      dropdownOpen || dropdownActive
                        ? "bg-accent/15 text-accent-burgundy"
                        : "bg-bg-card/50 text-text-dark hover:bg-accent/10"
                    }
                  `}
                >
                  GO TO
                  <HiOutlineChevronDown
                    size={14}
                    aria-hidden="true"
                    className={`
                      transition-transform duration-300

                      motion-reduce:transition-none

                      ${dropdownOpen ? "rotate-180" : ""}
                    `}
                  />
                </button>

                {/* ===================================
                    DESKTOP DROPDOWN PANEL
                    =================================== */}

                {dropdownOpen && (
                  <div
                    id="desktop-go-to"
                    className="
                      absolute top-full

                      left-1/2
                      -translate-x-1/2

                      w-[325px]
                      pt-4
                    "
                  >
                    <div
                      ref={dropdownPanelRef}
                      data-lenis-prevent
                      className="
                        relative

                        max-h-[calc(100dvh-120px)]

                        overflow-y-auto
                        overflow-x-hidden
                        overscroll-contain

                        rounded-[24px]

                        border border-accent/25

                        bg-bg-light

                        p-3

                        shadow-[0_18px_55px_rgba(0,0,0,0.15)]

                        origin-top
                      "
                    >
                      {/* Menu header */}

                      <div className="px-3 pt-2 pb-3">
                        <p
                          className="
                            font-mono

                            text-[0.62rem]

                            font-bold
                            tracking-[0.16em]

                            text-accent-text
                          "
                        >
                          EXPLORE PORTFOLIO
                        </p>
                      </div>

                      {/* Desktop navigation items */}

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
                              className={`
                                group flex
                                items-center gap-3

                                rounded-xl
                                p-2.5

                                transition-colors

                                ${focusClass}

                                ${
                                  isActive
                                    ? "bg-accent/15"
                                    : "hover:bg-accent/10"
                                }
                              `}
                            >
                              {/* Navigation icon */}

                              <span
                                className="
                                  grid h-10 w-10

                                  shrink-0
                                  place-items-center

                                  rounded-xl
                                  border border-accent/15

                                  bg-panel-light
                                  text-accent-text

                                  transition-colors

                                  group-hover:bg-accent/15
                                "
                              >
                                <Icon size={20} aria-hidden="true" />
                              </span>

                              {/* Navigation information */}

                              <span className="min-w-0 flex-1">
                                <span
                                  className={`
                                    block

                                    text-[0.82rem]
                                    font-bold

                                    ${
                                      isActive
                                        ? "text-accent-burgundy"
                                        : "text-text-dark"
                                    }
                                  `}
                                >
                                  {item.label}
                                </span>

                                <span
                                  className="
                                    mt-1 block

                                    text-[0.67rem]

                                    text-text-muted
                                  "
                                >
                                  {item.description}
                                </span>
                              </span>

                              <HiOutlineArrowUpRight
                                size={14}
                                aria-hidden="true"
                                className="
                                  shrink-0

                                  text-accent-text

                                  transition-transform

                                  group-hover:-translate-y-0.5
                                  group-hover:translate-x-0.5

                                  motion-reduce:transform-none
                                "
                              />
                            </a>
                          );
                        })}
                      </div>

                      {/* Complete archive */}

                      <div
                        className="
                          mt-3

                          border-t
                          border-accent/20

                          pt-3
                        "
                      >
                        <Link
                          to="/archive"
                          onClick={closeDropdown}
                          className={`
                            group flex

                            items-center gap-3

                            rounded-xl

                            bg-panel-light

                            p-3

                            hover:bg-accent/10

                            transition-colors

                            ${focusClass}
                          `}
                        >
                          <HiOutlineFolderOpen
                            size={21}
                            aria-hidden="true"
                            className="
                              shrink-0
                              text-accent-text
                            "
                          />

                          <span
                            className="
                              flex-1

                              text-[0.78rem]

                              font-bold

                              text-text-dark
                            "
                          >
                            Complete Archive
                          </span>

                          <HiOutlineArrowRight
                            size={16}
                            aria-hidden="true"
                            className="
                              shrink-0
                              text-accent-text

                              transition-transform

                              group-hover:translate-x-1

                              motion-reduce:transform-none
                            "
                          />
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* =====================================
                  SERVICES — COMING SOON
                  ===================================== */}

              <span
                role="link"
                aria-disabled="true"
                title="Services — Coming Soon"
                className="
                  relative inline-flex

                  flex-col
                  items-center justify-center

                  gap-[3px]

                  whitespace-nowrap

                  cursor-not-allowed
                  select-none
                "
              >
                <span
                  className="
                    font-sans

                    text-[0.78rem]
                    font-bold
                    tracking-[0.08em]

                    text-text-muted
                  "
                >
                  SERVICES
                </span>

                <span
                  className="
                    rounded-full

                    border border-accent/25

                    bg-accent/10

                    px-1.5 py-[1px]

                    font-mono

                    text-[0.48rem]
                    font-bold
                    tracking-[0.06em]

                    leading-tight

                    text-accent-text
                  "
                >
                  COMING SOON
                </span>
              </span>

              {/* =====================================
                  CONTACT — DIRECT LINK
                  ===================================== */}

              <a
                href="#contact"
                aria-current={active === "#contact" ? "location" : undefined}
                onClick={() => handleNavigation("#contact")}
                className={`
                  ${desktopLinkClass}

                  ${
                    active === "#contact"
                      ? "text-accent-burgundy"
                      : "text-text-muted hover:text-text-dark"
                  }
                `}
              >
                CONTACT
                <span
                  aria-hidden="true"
                  className={`
                    absolute -bottom-0.5

                    left-1/2
                    -translate-x-1/2

                    h-[2px] w-4

                    rounded-full
                    bg-accent

                    transition-opacity

                    ${active === "#contact" ? "opacity-100" : "opacity-0"}
                  `}
                />
              </a>
            </nav>

            {/* =======================================
                DESKTOP / TABLET RESUME BUTTON
                ======================================= */}

            {portfolio.resumePath && (
              <a
                href={portfolio.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className={`
                  hidden sm:inline-flex

                  min-h-[40px]

                  items-center justify-center

                  whitespace-nowrap

                  rounded-full

                  bg-primary-button
                  text-primary-button-ink

                  px-[18px] py-2.5

                  font-sans

                  text-[0.75rem]
                  font-bold
                  tracking-[0.08em]

                  hover:bg-primary-hover

                  hover:-translate-y-0.5

                  transition-all

                  motion-reduce:transform-none
                  motion-reduce:transition-none

                  ${focusClass}
                `}
              >
                RESUME ↓
              </a>
            )}

            {/* =======================================
                THEME SWITCHER
                ======================================= */}

            <ThemeSwitcher />

            {/* =======================================
                MOBILE HAMBURGER
                ======================================= */}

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
              className={`
                flex xl:hidden

                min-h-[44px]
                min-w-[44px]

                shrink-0 flex-col

                items-center justify-center

                gap-[5px]

                rounded-full

                bg-transparent
                border-0

                hover:bg-accent/10

                transition-colors

                ${focusClass}
              `}
            >
              <span
                aria-hidden="true"
                className={`
                  block h-0.5 w-[22px]

                  rounded-full
                  bg-text-dark

                  transition-transform

                  motion-reduce:transition-none

                  ${mobileOpen ? "translate-y-[3.5px] rotate-45" : ""}
                `}
              />

              <span
                aria-hidden="true"
                className={`
                  block h-0.5 w-[22px]

                  rounded-full
                  bg-text-dark

                  transition-transform

                  motion-reduce:transition-none

                  ${mobileOpen ? "-translate-y-[3.5px] -rotate-45" : ""}
                `}
              />
            </button>
          </div>
        </div>

        {/* ===========================================
            FLOATING MOBILE NAVIGATION
            =========================================== */}

        {mobileOpen && (
          <nav
            ref={mobileNavRef}
            id="mobile-navigation"
            data-lenis-prevent
            aria-label="Mobile navigation"
            className="
              absolute inset-x-0

              top-full mt-3

              flex xl:hidden

              max-h-[calc(100dvh-100px)]
              sm:max-h-[calc(100dvh-120px)]

              flex-col gap-1.5
              sm:gap-2

              overflow-y-auto
              overflow-x-hidden

              overscroll-contain

              rounded-[24px]
              sm:rounded-[28px]

              border border-accent/20

              bg-bg-light

              backdrop-blur-[20px]

              p-3 sm:p-5

              shadow-xl
            "
          >
            {/* Mobile navigation label */}

            <div
              className="
                flex shrink-0
                items-center gap-2

                px-3 py-2
              "
            >
              <span
                aria-hidden="true"
                className="
                  h-2 w-2

                  rounded-full
                  bg-accent
                "
              />

              <span
                className="
                  font-mono

                  text-[0.65rem]
                  font-bold

                  tracking-widest

                  text-accent-text
                "
              >
                EXPLORE PORTFOLIO
              </span>
            </div>

            {/* Mobile section links */}

            {navigation.map((item) => {
              const Icon = item.icon;

              const isActive = active === item.href;

              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => handleNavigation(item.href)}
                  className={`
                    flex shrink-0
                    items-center gap-3

                    min-h-[44px]

                    rounded-xl

                    px-3 py-2.5

                    transition-colors

                    ${focusClass}

                    ${
                      isActive
                        ? "bg-accent/15 text-accent-burgundy"
                        : "text-text-dark hover:bg-accent/10"
                    }
                  `}
                >
                  <span
                    className="
                      grid h-9 w-9

                      shrink-0
                      place-items-center

                      rounded-lg

                      bg-accent/10

                      text-accent-text
                    "
                  >
                    <Icon size={19} aria-hidden="true" />
                  </span>

                  <span className="min-w-0 flex-1">
                    <span
                      className="
                        block

                        text-sm
                        font-bold
                      "
                    >
                      {item.label}
                    </span>

                    <span
                      className="
                        mt-0.5 block

                        text-[0.65rem]

                        text-text-muted
                      "
                    >
                      {item.description}
                    </span>
                  </span>

                  <HiOutlineArrowUpRight
                    size={15}
                    aria-hidden="true"
                    className="
                      shrink-0

                      text-accent-text
                    "
                  />
                </a>
              );
            })}

            {/* =======================================
                MOBILE ARCHIVE LINK
                ======================================= */}

            <Link
              to="/archive"
              onClick={() => setMobileOpen(false)}
              className={`
                flex shrink-0
                items-center gap-3

                min-h-[44px]

                rounded-xl

                px-3 py-3

                bg-panel-light
                text-text-dark

                hover:bg-accent/10

                ${focusClass}
              `}
            >
              <HiOutlineFolderOpen
                size={22}
                aria-hidden="true"
                className="
                  shrink-0
                  text-accent-text
                "
              />

              <span
                className="
                  min-w-0 flex-1

                  text-sm font-bold
                "
              >
                Complete Archive
              </span>

              <HiOutlineArrowRight
                size={16}
                aria-hidden="true"
                className="
                  shrink-0
                  text-accent-text
                "
              />
            </Link>

            <div className="my-2 h-px shrink-0 bg-accent/20" />

            {/* =======================================
                MOBILE SERVICES PLACEHOLDER
                ======================================= */}

            <div
              role="link"
              aria-disabled="true"
              className="
                flex shrink-0

                items-center justify-between

                gap-3

                rounded-xl

                px-3 py-3

                cursor-not-allowed
                select-none
              "
            >
              <span
                className="
                  font-serif text-base

                  font-bold

                  text-text-muted
                "
              >
                SERVICES
              </span>

              <span
                className="
                  whitespace-nowrap

                  rounded-full

                  border border-accent/25

                  bg-accent/10

                  px-2.5 py-1

                  font-mono

                  text-[0.58rem]
                  font-bold

                  text-accent-text
                "
              >
                COMING SOON
              </span>
            </div>

            {/* =======================================
                MOBILE CONTACT
                ======================================= */}

            <a
              href="#contact"
              onClick={() => handleNavigation("#contact")}
              aria-current={active === "#contact" ? "location" : undefined}
              className={`
                flex shrink-0

                min-h-[44px]

                items-center
                justify-between

                rounded-xl

                px-3 py-3

                font-serif text-base

                font-bold

                hover:bg-accent/10

                ${focusClass}

                ${
                  active === "#contact"
                    ? "bg-accent/15 text-accent-burgundy"
                    : "text-text-dark"
                }
              `}
            >
              CONTACT
              <HiOutlineArrowRight size={17} aria-hidden="true" />
            </a>

            <div className="my-2 h-px shrink-0 bg-accent/20" />

            {/* =======================================
                MOBILE RESUME
                ======================================= */}

            {portfolio.resumePath && (
              <a
                href={portfolio.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className={`
                  inline-flex shrink-0

                  min-h-[44px]

                  self-start

                  items-center justify-center

                  rounded-full

                  bg-primary-button
                  text-primary-button-ink

                  px-5 py-3

                  font-sans

                  text-[0.78rem]
                  font-bold
                  tracking-[0.08em]

                  hover:bg-primary-hover

                  transition-colors

                  ${focusClass}
                `}
              >
                VIEW RESUME ↓
              </a>
            )}

            {/* Academic identity */}

            <span
              className="
                shrink-0

                px-3 pt-3 pb-1

                font-mono

                text-[0.65rem]
                sm:text-[0.70rem]

                tracking-wider

                text-text-muted
              "
            >
              B.TECH CSE · 2028
            </span>
          </nav>
        )}
      </div>
    </header>
  );
}
