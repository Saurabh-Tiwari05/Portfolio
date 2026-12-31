import { useEffect, useRef, useState } from "react";

import { gsap } from "@/lib/gsap";
import { portfolio } from "@/data/portfolio";

import { useMagnetic } from "@/components/editorial/useMagnetic";
import { FlipCard } from "@/components/editorial/FlipCard";
import { NeuralBackground } from "@/components/editorial/NeuralBackground";
import {
  SiGithub,
  SiLeetcode,
  SiHackerrank,
  SiInstagram,
} from "react-icons/si";

import { FaLinkedin } from "react-icons/fa";
import { useTheme } from "@/context/ThemeContext";
import { VisitorCounter } from "@/components/VisitorCounter";
// =====================================================
// HERO CONFIGURATION
// =====================================================

const headline = "PORTFOLIO";

const decodeCharacters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

const roles = portfolio.rolesCycle.length
  ? portfolio.rolesCycle
  : [portfolio.role];

const initials = portfolio.name
  .split(" ")
  .filter(Boolean)
  .slice(0, 2)
  .map((name) => name[0].toUpperCase())
  .join("");

const personalityQuotes = [
  {
    tag: "01 / CURIOSITY",
    text: "Stay curious, question assumptions and keep learning.",
  },
  {
    tag: "02 / CODE",
    text: portfolio.motto,
  },
  {
    tag: "03 / CREATION",
    text: portfolio.philosophy,
  },
];

// =====================================================
// RESPONSIVE MEDIA QUERY HOOK
// =====================================================

function useMediaPreference(query: string) {
  const [matches, setMatches] = useState(
    () => typeof window !== "undefined" && window.matchMedia(query).matches,
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia(query);

    const update = () => {
      setMatches(mediaQuery.matches);
    };

    update();

    mediaQuery.addEventListener("change", update);

    return () => {
      mediaQuery.removeEventListener("change", update);
    };
  }, [query]);

  return matches;
}

// =====================================================
// REDUCED MOTION PREFERENCE
// =====================================================

function useReducedMotionPreference() {
  return useMediaPreference("(prefers-reduced-motion: reduce)");
}

// =====================================================
// FINE POINTER DETECTION
// =====================================================

function useFinePointer() {
  return useMediaPreference("(hover: hover) and (pointer: fine)");
}

// =====================================================
// TECHNICAL PORTRAIT CORNERS
// =====================================================

function PortraitCorners() {
  const base = `
    pointer-events-none absolute z-10
    h-5 w-5 sm:h-6 sm:w-6
    border-accent
  `;

  return (
    <>
      <span
        aria-hidden="true"
        className={`
          ${base}
          left-3 top-3
          rounded-tl-md
          border-l-2 border-t-2
        `}
      />

      <span
        aria-hidden="true"
        className={`
          ${base}
          right-3 top-3
          rounded-tr-md
          border-r-2 border-t-2
        `}
      />

      <span
        aria-hidden="true"
        className={`
          ${base}
          bottom-3 left-3
          rounded-bl-md
          border-b-2 border-l-2
        `}
      />

      <span
        aria-hidden="true"
        className={`
          ${base}
          bottom-3 right-3
          rounded-br-md
          border-b-2 border-r-2
        `}
      />
    </>
  );
}

// =====================================================
// THEME-AWARE PORTRAIT WITH FALLBACK
// =====================================================

function ThemePortrait({ src, fallback }: { src: string; fallback?: string }) {
  const [failed, setFailed] = useState<Record<string, boolean>>({});

  const candidates = Array.from(
    new Set([src, fallback].filter((value): value is string => Boolean(value))),
  );

  const activeSrc = candidates.find((image) => !failed[image]);

  // Fallback if neither image is available.

  if (!activeSrc) {
    return (
      <div
        className="
          absolute inset-0

          flex flex-col
          items-center justify-center

          bg-panel-light px-4
        "
      >
        <span
          className="
            font-serif

            text-[4.5rem]
            sm:text-[6rem]

            font-extrabold
            text-text-dark
          "
        >
          {initials}
        </span>

        <span
          className="
            text-center

            font-mono text-xs
            tracking-widest

            text-text-muted
          "
        >
          {portfolio.name.toUpperCase()}
        </span>
      </div>
    );
  }

  return (
    <img
      key={activeSrc}
      src={activeSrc}
      alt={`Portrait of ${portfolio.name}`}
      {...{ fetchpriority: "high" }}
      loading="eager"
      decoding="async"
      draggable={false}
      onError={() => {
        setFailed((previous) => ({
          ...previous,
          [activeSrc]: true,
        }));
      }}
      className="
        theme-portrait

        absolute inset-0

        h-full w-full

        object-cover object-top

        motion-reduce:animate-none
      "
    />
  );
}

// =====================================================
// PERFORMANCE-OPTIMIZED TEXT DECODING ANIMATION
// =====================================================

function DecodingRole({ reducedMotion }: { reducedMotion: boolean }) {
  const [text, setText] = useState(roles[0]);

  const [roleIndex, setRoleIndex] = useState(0);

  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let index = 0;

    let animationFrame = 0;

    let isVisible = true;

    let lastRenderTime = 0;

    setText(roles[0]);
    setRoleIndex(0);

    if (reducedMotion || roles.length <= 1) {
      return;
    }

    // =============================================
    // STOP CURRENT DECODING ANIMATION
    // =============================================

    const stopDecoding = () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);

        animationFrame = 0;
      }

      setText(roles[index]);
    };

    // =============================================
    // PAUSE WHEN OUTSIDE THE VIEWPORT
    // =============================================

    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            ([entry]) => {
              isVisible = entry.isIntersecting;

              if (!isVisible) {
                stopDecoding();
              }
            },
            {
              threshold: 0,
            },
          )
        : null;

    if (rootRef.current) {
      observer?.observe(rootRef.current);
    }

    // =============================================
    // BACKGROUND TAB HANDLING
    // =============================================

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopDecoding();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    // =============================================
    // DECODE NEXT ROLE
    // =============================================

    const decodeNextRole = () => {
      if (!isVisible || document.hidden) {
        return;
      }

      cancelAnimationFrame(animationFrame);

      index = (index + 1) % roles.length;

      const target = roles[index];

      const start = performance.now();

      lastRenderTime = 0;

      setRoleIndex(index);

      const animate = (now: number) => {
        if (!isVisible || document.hidden) {
          stopDecoding();

          return;
        }

        const progress = Math.min((now - start) / 650, 1);

        if (progress >= 1) {
          setText(target);

          animationFrame = 0;

          return;
        }

        // Limit React text updates to roughly 30 FPS.
        // A text scramble does not need 60+ updates/sec.

        if (!lastRenderTime || now - lastRenderTime >= 33) {
          lastRenderTime = now;

          const resolved = Math.floor(target.length * progress);

          const decoded = target
            .split("")
            .map((character, position) => {
              if (position < resolved || character === " ") {
                return character;
              }

              return decodeCharacters[
                Math.floor(Math.random() * decodeCharacters.length)
              ];
            })
            .join("");

          setText(decoded);
        }

        animationFrame = requestAnimationFrame(animate);
      };

      animationFrame = requestAnimationFrame(animate);
    };

    const interval = window.setInterval(decodeNextRole, 3400);

    // =============================================
    // CLEANUP
    // =============================================

    return () => {
      window.clearInterval(interval);

      cancelAnimationFrame(animationFrame);

      observer?.disconnect();

      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [reducedMotion]);

  return (
    <div ref={rootRef} className="mt-3 sm:mt-4">
      <div
        className="
          flex min-h-[30px]
          min-w-0

          items-center gap-2

          font-mono

          text-[0.72rem]
          sm:text-[0.85rem]

          font-bold tracking-wide
        "
      >
        <span
          aria-hidden="true"
          className="
            shrink-0
            text-accent-text
          "
        >
          &gt;_
        </span>

        <span
          aria-hidden="true"
          className="
            min-w-0
            break-words

            text-text-dark
          "
        >
          {text}
        </span>

        {/* Stable accessible role description */}

        <span className="sr-only">{portfolio.role}</span>

        {/* Decorative terminal cursor */}

        <span
          aria-hidden="true"
          className="
            h-4 w-[2px]
            shrink-0

            bg-accent-burgundy

            animate-blink
            motion-reduce:animate-none
          "
        />
      </div>

      {/* Role indicators */}

      <div
        aria-hidden="true"
        className="
          mt-2 flex
          items-center gap-1.5
        "
      >
        {roles.map((_, index) => (
          <span
            key={index}
            className={`
              h-[3px]
              rounded-full

              transition-all duration-300
              motion-reduce:transition-none

              ${
                index === roleIndex
                  ? "w-7 bg-accent-burgundy"
                  : "w-3 bg-accent/30"
              }
            `}
          />
        ))}
      </div>
    </div>
  );
}

// =====================================================
// MAIN HERO COMPONENT
// =====================================================

export function HeroEditorial() {
  const { theme, profileImage } = useTheme();

  const reducedMotion = useReducedMotionPreference();

  const finePointer = useFinePointer();

  // Advanced card effects are enabled only
  // for compatible pointer-based devices.

  const enhancedCardEffects = finePointer && !reducedMotion;

  // =============================================
  // ELEMENT REFERENCES
  // =============================================

  const sectionRef = useRef<HTMLElement>(null);

  const cardRef = useRef<HTMLDivElement>(null);

  const titleRef = useRef<HTMLHeadingElement>(null);

  const cta1Ref = useMagnetic<HTMLAnchorElement>(18);

  const cta2Ref = useMagnetic<HTMLAnchorElement>(14);

  // =============================================
  // RESPONSIVE HERO ANIMATIONS
  // =============================================

  useEffect(() => {
    const section = sectionRef.current;

    const title = titleRef.current;

    if (!section || !title) return;

    const mm = gsap.matchMedia();

    // ===========================================
    // DESKTOP & TABLET CINEMATIC ENTRANCE
    // ===========================================

    mm.add(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      () => {
        const letters = title.querySelectorAll("[data-hero-letter]");

        const intro = section.querySelectorAll("[data-hero-intro]");

        const details = section.querySelectorAll("[data-hero-detail]");

        const timeline = gsap.timeline({
          defaults: {
            ease: "power3.out",
          },
        });

        // =======================================
        // HEADLINE CHARACTER ENTRANCE
        // =======================================

        timeline.fromTo(
          letters,
          {
            yPercent: 85,

            opacity: 0,
          },
          {
            yPercent: 0,

            opacity: 1,

            duration: 0.9,

            stagger: 0.055,

            clearProps: "transform,opacity",
          },
        );

        // =======================================
        // PERSONAL INTRODUCTION
        // =======================================

        timeline.fromTo(
          intro,
          {
            y: 20,

            opacity: 0.75,
          },
          {
            y: 0,

            opacity: 1,

            duration: 0.65,

            stagger: 0.1,

            immediateRender: false,

            clearProps: "transform,opacity",
          },
          "-=0.45",
        );

        // =======================================
        // SUPPORTING CONTENT
        // =======================================

        timeline.fromTo(
          details,
          {
            y: 12,
          },
          {
            y: 0,

            duration: 0.5,

            stagger: 0.07,

            immediateRender: false,

            clearProps: "transform",
          },
          "-=0.35",
        );
      },
    );

    // ===========================================
    // LIGHTWEIGHT MOBILE HERO ENTRANCE
    //
    // No initial opacity hiding.
    // Biography, buttons and portrait are
    // available without waiting for a timeline.
    // ===========================================

    mm.add(
      "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
      () => {
        const letters = title.querySelectorAll("[data-hero-letter]");

        gsap.fromTo(
          letters,
          {
            y: 7,
          },
          {
            y: 0,

            duration: 0.35,

            stagger: 0.025,

            ease: "power2.out",

            immediateRender: false,

            clearProps: "transform",
          },
        );
      },
    );

    // ===========================================
    // DESKTOP PORTRAIT PARALLAX
    // ===========================================

    mm.add(
      "(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
      () => {
        if (!cardRef.current) return;

        gsap.to(cardRef.current, {
          y: -18,

          ease: "none",

          scrollTrigger: {
            trigger: section,

            start: "top top",

            end: "bottom top",

            scrub: 0.8,
          },
        });
      },
    );

    // ===========================================
    // CLEANUP
    // ===========================================

    return () => {
      mm.revert();
    };
  }, []);

  // =============================================
  // SHARED BUTTON STYLES
  // =============================================

  const focusClass = `
    focus-visible:outline-none
    focus-visible:ring-2
    focus-visible:ring-accent-text
  `;

  const buttonBase = `
    magnetic inline-flex

    min-h-[44px]
    min-w-0

    items-center justify-center

    gap-1.5 sm:gap-2

    rounded-full

    px-3.5 py-3
    sm:px-7 sm:py-3.5

    text-center

    text-[0.65rem]
    sm:text-[0.78rem]

    font-bold

    tracking-[0.06em]
    sm:tracking-[0.08em]

    transition-colors

    motion-reduce:transition-none

    ${focusClass}
  `;

  const primaryButtonClass = `
    ${buttonBase}

    bg-primary-button
    text-primary-button-ink

    shadow-[0_6px_20px_rgba(0,0,0,0.12)]

    hover:bg-primary-hover
  `;

  const secondaryButtonClass = `
    ${buttonBase}

    border-[1.5px]
    border-text-dark

    bg-transparent
    text-text-dark

    hover:bg-primary-button
    hover:text-primary-button-ink
    hover:border-primary-button
  `;

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="
        relative isolate

        overflow-hidden

        bg-panel-light
        text-text-dark
      "
    >
      {/* ===========================================
          THEME-AWARE AMBIENT BACKGROUND
          =========================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none

          absolute inset-0
        "
        style={{
          background: `
            radial-gradient(
              ellipse at 82% 30%,
              rgb(var(--accent-rgb) / 0.13),
              transparent 48%
            ),
            radial-gradient(
              ellipse at 12% 85%,
              rgb(var(--accent-rgb) / 0.06),
              transparent 45%
            )
          `,
        }}
      />

      {/* Optimized interactive neural network */}

      <NeuralBackground />

      {/* ===========================================
          MAIN CONTENT CONTAINER
          =========================================== */}

      <div
        className="
          relative z-10

          mx-auto max-w-[1450px]

          px-4 sm:px-[4vw]

          pt-[84px]
          sm:pt-[100px]
          lg:pt-[108px]

          pb-8 sm:pb-10
        "
      >
        {/* =========================================
            EDITORIAL HEADLINE
            ========================================= */}

        <div
          className="
            mb-5 lg:mb-6

            border-b-2
            border-text-dark

            pb-3
          "
        >
          {/* Editorial eyebrow */}

          <p
            data-hero-intro
            className="
              mb-2

              font-mono

              text-[0.60rem]
              sm:text-[0.78rem]

              font-bold

              tracking-[0.18em]
              sm:tracking-[0.3em]

              text-accent-burgundy
            "
          >
            CURIOSITY / CODE / CREATION
          </p>

          {/* Animated portfolio headline */}

          <h1
            ref={titleRef}
            aria-label="Portfolio"
            className="
              overflow-hidden

              font-serif
              font-[900]

              text-[clamp(2rem,11.8vw,10.5rem)]
              sm:text-[clamp(2.6rem,12vw,10.5rem)]

              tracking-[-0.055em]

              leading-[0.92]
              sm:leading-[0.86]

              text-text-dark

              whitespace-nowrap
            "
          >
            {headline.split("").map((letter, index) => (
              <span
                key={index}
                data-hero-letter
                aria-hidden="true"
                className="inline-block"
              >
                {letter}
              </span>
            ))}

            <span
              data-hero-letter
              aria-hidden="true"
              className="
                inline-block

                ml-[0.02em]

                text-accent
              "
            >
              .
            </span>
          </h1>

          {/* Tagline and edition */}

          <div
            data-hero-intro
            className="
              mt-2

              flex flex-wrap

              items-end justify-between

              gap-x-3 gap-y-2
            "
          >
            <p
              className="
                font-serif italic

                text-[clamp(1.2rem,2.6vw,2.4rem)]

                tracking-[-0.035em]

                leading-tight

                text-accent-burgundy
              "
            >
              Building what matters.
            </p>

            <span
              className="
                inline-flex
                items-center gap-2

                rounded-full

                border border-accent/25

                bg-bg-card/60

                px-2.5 py-1
                sm:px-3 sm:py-1.5

                font-mono

                text-[0.55rem]
                sm:text-[0.7rem]

                font-bold

                tracking-[0.12em]
                sm:tracking-[0.16em]

                text-text-muted

                sm:backdrop-blur
              "
            >
              <span
                aria-hidden="true"
                className="
                  h-1.5 w-1.5

                  rounded-full
                  bg-accent
                "
              />
              2026 EDITION
            </span>
          </div>
        </div>

        {/* =========================================
            MAIN HERO — RESPONSIVE TWO-COLUMN GRID
            ========================================= */}

        <div
          className="
            grid min-w-0

            items-start

            gap-6 sm:gap-8

            lg:grid-cols-[1.2fr_0.8fr]
            lg:gap-12
          "
        >
          {/* =======================================
              LEFT — PERSONAL INTRODUCTION
              ======================================= */}

          <div
            data-hero-intro
            className="
              flex min-w-0
              flex-col
            "
          >
            {/* Greeting */}

            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="
                  h-px w-8

                  bg-accent
                "
              />

              <p
                className="
                  text-[0.70rem]
                  sm:text-[0.75rem]

                  font-bold

                  tracking-[0.2em]

                  text-accent-burgundy
                "
              >
                HELLO, I'M
              </p>
            </div>

            {/* Personal name */}

            <h2
              className="
                mt-3 sm:mt-4

                font-serif
                font-extrabold

                text-[clamp(2.1rem,9vw,3.2rem)]
                lg:text-[clamp(2.5rem,4.8vw,4.4rem)]

                tracking-[-0.045em]

                leading-[1.02]
                lg:leading-[0.98]

                text-text-dark
              "
            >
              {portfolio.name}

              <span className="text-accent">.</span>
            </h2>

            {/* Engineering identity */}

            <p
              className="
                mt-3 sm:mt-4

                flex items-center gap-2

                font-mono

                text-[0.65rem]
                sm:text-[0.78rem]

                font-bold

                tracking-[0.08em]
                sm:tracking-[0.12em]

                text-accent-burgundy
              "
            >
              <span
                aria-hidden="true"
                className="
                  h-1.5 w-1.5

                  shrink-0

                  rounded-full

                  bg-accent-burgundy
                "
              />
              AI/ML & FULL-STACK DEVELOPER
            </p>

            {/* Optimized dynamic role animation */}

            <DecodingRole reducedMotion={reducedMotion} />

            {/* Biography */}

            <p
              className="
                hero-biography

                mt-3 sm:mt-4

                max-w-[580px]

                text-[0.88rem]
                sm:text-[1.03rem]

                leading-[1.75]
                sm:leading-[1.85]

                text-text-muted
              "
            >
              {portfolio.bio}
            </p>

            {/* Location and academic identity */}

            <div
              className="
                mt-4 sm:mt-5

                flex flex-wrap

                items-center

                gap-x-3 gap-y-1.5
                sm:gap-x-4 sm:gap-y-2

                font-mono

                text-[0.63rem]
                sm:text-[0.68rem]

                tracking-wide

                text-text-muted
              "
            >
              <span>{portfolio.location}</span>

              <span
                aria-hidden="true"
                className="
                  hidden sm:block

                  h-1 w-1

                  rounded-full bg-accent
                "
              />

              <span>B.TECH CSE · 2028</span>
            </div>

            {/* =====================================
                PRIMARY ACTIONS
                ===================================== */}

            <div
              className="
                mt-5 sm:mt-7

                grid grid-cols-2

                gap-2

                min-[480px]:flex
                min-[480px]:flex-wrap

                sm:gap-3
              "
            >
              <a ref={cta1Ref} href="#projects" className={primaryButtonClass}>
                EXPLORE WORK
                <span aria-hidden="true" className="shrink-0">
                  ↗
                </span>
              </a>

              <a ref={cta2Ref} href="#contact" className={secondaryButtonClass}>
                LET'S CONNECT
                <span aria-hidden="true" className="shrink-0">
                  →
                </span>
              </a>
            </div>

            {/* =====================================
                PUBLIC VISITOR COUNTER
                ===================================== */}

            <div className="mt-5 sm:mt-6">
              <VisitorCounter />
            </div>

            {/* =====================================
                BEYOND THE PORTFOLIO
                ===================================== */}

            <div className="mt-6 sm:mt-8">
              <p
                className="
                  mb-3 font-mono
                  text-[0.65rem] sm:text-[0.72rem]
                  font-bold tracking-[0.18em]
                  text-text-muted
                "
              >
                BEYOND THE PORTFOLIO
              </p>

              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                {portfolio.social.map((social) => {
                  const brands = {
                    github: {
                      Icon: SiGithub,
                      color: "currentColor",
                    },
                    linkedin: {
                      Icon: FaLinkedin,
                      color: "#0A66C2",
                    },
                    leetcode: {
                      Icon: SiLeetcode,
                      color: "#FFA116",
                    },
                    hackerrank: {
                      Icon: SiHackerrank,
                      color: "#00B85C",
                    },
                    instagram: {
                      Icon: SiInstagram,
                      color: "#E4405F",
                    },
                  };

                  const brand =
                    brands[social.name.toLowerCase() as keyof typeof brands];

                  const Icon = brand?.Icon;

                  return (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${social.name} profile`}
                      className="
                        group relative
                        inline-flex min-h-[44px]
                        items-center justify-center gap-2

                        rounded-full
                        border border-text-dark/20
                        bg-bg-card/60

                        px-3.5 py-2.5
                        sm:px-4

                        font-mono
                        text-[0.68rem] sm:text-xs
                        font-bold tracking-wide

                        text-text-dark

                        transition-all duration-300 ease-out

                        hover:border-accent-burgundy
                        hover:bg-bg-card
                        hover:shadow-[0_6px_20px_rgba(0,0,0,0.08)]

                        motion-safe:hover:-translate-y-1
                        motion-safe:active:scale-95

                        motion-reduce:transition-none

                        focus-visible:outline
                        focus-visible:outline-2
                        focus-visible:outline-offset-4
                        focus-visible:outline-accent-text
                      "
                    >
                      {Icon && (
                        <Icon
                          size={17}
                          style={{ color: brand.color }}
                          aria-hidden="true"
                          className="
                            shrink-0

                            transition-transform duration-300

                            motion-safe:group-hover:scale-110
                            motion-reduce:transition-none
                          "
                        />
                      )}

                      <span>{social.name}</span>

                      <span
                        aria-hidden="true"
                        className="
                          inline-block
                          text-accent-burgundy

                          transition-transform duration-300

                          motion-safe:group-hover:translate-x-0.5
                          motion-safe:group-hover:-translate-y-0.5

                          motion-reduce:transition-none
                        "
                      >
                        ↗
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* =======================================
              RIGHT — DEVELOPER IDENTITY CARD
              ======================================= */}

          <div
            data-hero-intro
            className="
              relative flex min-w-0

              flex-col items-center

              lg:items-end
            "
          >
            <div
              className="
                relative w-full

                max-w-[340px]

                sm:max-w-[385px]
              "
            >
              {/* Decorative offset outline */}

              <div
                aria-hidden="true"
                className="
                  pointer-events-none

                  absolute inset-0

                  translate-x-2
                  translate-y-2

                  sm:translate-x-3
                  sm:translate-y-3

                  rotate-[2deg]

                  sm:rotate-[3deg]

                  rounded-[26px]

                  border border-accent/45

                  bg-accent/10
                "
              />

              <div ref={cardRef} className="relative w-full">
                <FlipCard
                  className="
                    w-full

                    h-[370px]

                    min-[375px]:h-[390px]

                    sm:h-[430px]
                  "
                  // =================================
                  // CARD INTERACTION CONFIGURATION
                  // =================================

                  flipOnHover={false}
                  flipOnClick
                  // Advanced desktop effects only.

                  tilt={enhancedCardEffects}
                  tiltMax={8}
                  glare={enhancedCardEffects}
                  glareOpacity={0.12}
                  hoverScale={enhancedCardEffects ? 1.015 : 1}
                  shadow={enhancedCardEffects}
                  radius={24}
                  stiffness={170}
                  damping={22}
                  background="var(--bg-card)"
                  color="var(--text-dark)"
                  shadowColor="var(--bg-dark)"
                  shadowOpacity={0.18}
                  ariaLabel={`${portfolio.name} — flip card to explore engineering philosophy`}
                  // =================================
                  // FRONT — DEVELOPER IDENTITY
                  // =================================

                  front={
                    <div
                      className="
                        relative flex

                        h-full w-full

                        flex-col

                        overflow-hidden

                        rounded-[24px]

                        border border-accent/40

                        bg-bg-dark

                        text-text-light

                        p-3
                      "
                    >
                      {/* Technical header */}

                      <div
                        className="
                          flex items-center

                          justify-between gap-2

                          px-1 pb-2.5

                          sm:pb-3

                          font-mono

                          text-[0.60rem]
                          sm:text-[0.65rem]

                          tracking-[0.13em]
                        "
                      >
                        <span className="text-accent">ENGINEER_ID</span>

                        <span className="text-text-light">{initials}—001</span>
                      </div>

                      {/* Portrait area */}

                      <div
                        className="
                          relative min-h-0

                          flex-1

                          overflow-hidden

                          rounded-[12px]

                          bg-panel-light
                        "
                      >
                        <ThemePortrait
                          key={theme}
                          src={profileImage}
                          fallback={portfolio.profileImage}
                        />

                        <PortraitCorners />

                        <div
                          aria-hidden="true"
                          className="
                            pointer-events-none

                            absolute inset-0

                            bg-gradient-to-t

                            from-black/20
                            to-transparent
                          "
                        />
                      </div>

                      {/* Personal identity footer */}

                      <div className="px-1 pt-3">
                        <p
                          className="
                            font-sans

                            text-[0.86rem]
                            sm:text-[0.93rem]

                            font-bold

                            tracking-[0.08em]

                            text-text-light
                          "
                        >
                          {portfolio.name.toUpperCase()}
                        </p>

                        <div
                          className="
                            mt-1.5

                            flex flex-wrap

                            items-center
                            justify-between

                            gap-x-2 gap-y-1

                            font-mono

                            text-[0.55rem]
                            sm:text-[0.60rem]

                            tracking-wide

                            text-accent
                          "
                        >
                          <span>AI/ML · FULL-STACK</span>

                          <span>PSIT · 2028</span>
                        </div>

                        {/* Decorative ID barcode */}

                        <div
                          aria-hidden="true"
                          className="
                            mt-3

                            flex items-center

                            justify-between gap-2

                            border-t
                            border-accent/20

                            pt-2.5
                          "
                        >
                          <div
                            aria-hidden="true"
                            className="
    hero-id-barcode
    h-4 w-[88px]
    sm:w-[110px]
    shrink-0
  "
                          />

                          <span
                            className="
                              text-right

                              font-mono

                              text-[0.50rem]
                              sm:text-[0.55rem]

                              tracking-wide

                              sm:tracking-widest

                              text-accent
                            "
                          >
                            CURIOSITY / CODE
                          </span>
                        </div>
                      </div>
                    </div>
                  }
                  // =================================
                  // BACK — ENGINEERING PRINCIPLES
                  // =================================

                  back={
                    <div
                      className="
                        relative flex

                        h-full w-full

                        flex-col

                        overflow-hidden

                        rounded-[24px]

                        border border-accent/50

                        bg-bg-dark

                        text-text-light

                        p-4 sm:p-6
                      "
                    >
                      {/* Background glow */}

                      <div
                        aria-hidden="true"
                        className="
                          pointer-events-none

                          absolute inset-0
                        "
                        style={{
                          background: `
                            radial-gradient(
                              ellipse at top right,
                              rgb(var(--accent-rgb) / 0.2),
                              transparent 65%
                            )
                          `,
                        }}
                      />

                      {/* Back card heading */}

                      <div
                        className="
                          relative shrink-0

                          border-b
                          border-accent/25

                          pb-3 sm:pb-4
                        "
                      >
                        <p
                          className="
                            font-mono

                            text-[0.60rem]
                            sm:text-[0.65rem]

                            tracking-[0.2em]

                            text-accent
                          "
                        >
                          BEHIND THE CODE
                        </p>

                        <h3
                          className="
                            mt-2 sm:mt-3

                            font-serif

                            text-2xl
                            sm:text-3xl

                            font-bold

                            leading-tight
                          "
                        >
                          Building what
                          <br />
                          <span
                            className="
                              italic

                              text-accent
                            "
                          >
                            matters.
                          </span>
                        </h3>
                      </div>

                      {/* Engineering principles */}

                      <div
                        className="
                          relative min-h-0

                          flex flex-1 flex-col

                          justify-center

                          gap-3 sm:gap-4

                          py-3 sm:py-4
                        "
                      >
                        {personalityQuotes.map((quote) => (
                          <div key={quote.tag}>
                            <p
                              className="
                                  font-mono

                                  text-[0.58rem]
                                  sm:text-[0.60rem]

                                  tracking-widest

                                  text-accent
                                "
                            >
                              {quote.tag}
                            </p>

                            <p
                              className="
                                  mt-1 sm:mt-1.5

                                  text-[0.76rem]
                                  sm:text-[0.84rem]

                                  leading-relaxed

                                  text-text-light-muted
                                "
                            >
                              {quote.text}
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* Back card footer */}

                      <div
                        className="
                          relative shrink-0

                          flex items-center

                          justify-between gap-2

                          border-t
                          border-accent/25

                          pt-3
                        "
                      >
                        <span
                          className="
                            font-serif

                            text-xl font-bold

                            text-accent
                          "
                        >
                          {initials}.
                        </span>

                        <span
                          className="
                            text-right

                            font-mono

                            text-[0.53rem]
                            sm:text-[0.58rem]

                            tracking-wide

                            sm:tracking-widest

                            text-text-light-muted
                          "
                        >
                          THINK · BUILD · IMPROVE
                        </span>
                      </div>
                    </div>
                  }
                />
              </div>
            </div>

            {/* Accessible interaction hint */}

            <p
              className="
                mt-5 sm:mt-7

                text-center

                font-mono

                text-[0.60rem]
                sm:text-[0.65rem]

                tracking-[0.12em]

                text-text-muted
              "
            >
              CLICK OR TAP TO EXPLORE ↻
            </p>
          </div>
        </div>

        {/* =========================================
            ACHIEVEMENT STATISTICS
            ========================================= */}

        <div
          className="
            mt-8 sm:mt-12 lg:mt-14

            grid grid-cols-3

            gap-2 sm:gap-4
          "
        >
          {portfolio.stats.map((stat, index) => (
            <div
              key={stat.label}
              data-hero-detail
              className="
                group relative min-w-0

                rounded-xl
                sm:rounded-2xl

                border border-accent/20

                bg-bg-card/70

                p-2.5
                sm:p-5
                lg:p-6

                sm:backdrop-blur-sm

                transition-colors

                hover:border-accent-burgundy

                motion-safe:transition-transform
                motion-safe:hover:-translate-y-1

                motion-reduce:transition-none
              "
            >
              <div
                className="
                  mb-2 sm:mb-3

                  flex items-center

                  justify-between gap-1
                "
              >
                <span
                  className="
                    font-mono

                    text-[0.55rem]
                    sm:text-[0.65rem]

                    text-text-muted
                  "
                >
                  / 0{index + 1}
                </span>

                <span
                  aria-hidden="true"
                  className="
                    h-1.5 w-1.5

                    rounded-full

                    bg-accent
                  "
                />
              </div>

              <p
                className="
                  font-serif

                  font-extrabold

                  text-[clamp(1.25rem,4vw,3.4rem)]

                  leading-none

                  tracking-tight

                  text-text-dark

                  break-words
                "
              >
                {stat.value}
              </p>

              <p
                className="
                  mt-2

                  font-mono

                  text-[0.52rem]
                  sm:text-[0.72rem]

                  font-bold

                  tracking-wide

                  text-text-muted

                  break-words
                "
              >
                {stat.label.toUpperCase()}
              </p>
            </div>
          ))}
        </div>

        {/* =========================================
            CORE ENGINEERING DOMAINS
            ========================================= */}

        <div
          className="
            mt-4 sm:mt-6

            grid

            gap-3 sm:gap-4

            md:grid-cols-3
          "
        >
          {portfolio.pillars.map((pillar, index) => (
            <div
              key={pillar.title}
              data-hero-detail
              className="
                group relative min-w-0

                rounded-2xl

                border border-accent/15

                bg-bg-card/65

                sm:backdrop-blur-sm

                p-4 sm:p-5

                transition-colors

                hover:border-accent-burgundy

                motion-safe:transition-transform
                motion-safe:hover:-translate-y-1

                sm:hover:shadow-[0_10px_28px_rgba(0,0,0,0.06)]

                motion-reduce:transition-none
              "
            >
              <div
                className="
                  flex items-center

                  justify-between gap-3
                "
              >
                <span
                  className="
                    font-mono

                    text-[0.65rem]
                    sm:text-[0.68rem]

                    font-bold

                    tracking-widest

                    text-accent-burgundy
                  "
                >
                  DOMAIN / 0{index + 1}
                </span>

                <span
                  aria-hidden="true"
                  className="
                    text-accent-text

                    transition-transform

                    group-hover:translate-x-0.5
                    group-hover:-translate-y-0.5

                    motion-reduce:transform-none
                  "
                >
                  ↗
                </span>
              </div>

              <h3
                className="
                  mt-3

                  font-serif

                  text-[1rem]

                  font-extrabold

                  tracking-wide

                  text-text-dark
                "
              >
                {pillar.title}
              </h3>

              <p
                className="
                  mt-2

                  text-[0.82rem]
                  sm:text-[0.84rem]

                  leading-relaxed

                  text-text-muted
                "
              >
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>

        {/* =========================================
            HERO FOOTER
            ========================================= */}

        <div
          className="
            mt-7 sm:mt-10

            flex items-center

            gap-3 sm:gap-4

            text-center

            font-mono

            text-[0.60rem]
            sm:text-[0.68rem]

            tracking-[0.14em]

            text-text-muted
          "
        >
          <span
            aria-hidden="true"
            className="
              h-px flex-1

              bg-text-dark/15
            "
          />

          <a
            href="#projects"
            className={`
              inline-flex

              items-center gap-2

              rounded-sm

              hover:text-accent-burgundy

              transition-colors

              ${focusClass}
            `}
          >
            SCROLL TO EXPLORE
            <span
              aria-hidden="true"
              className="
                animate-bounce

                motion-reduce:animate-none
              "
            >
              ↓
            </span>
          </a>

          <span
            aria-hidden="true"
            className="
              h-px flex-1

              bg-text-dark/15
            "
          />
        </div>
      </div>
    </section>
  );
}
