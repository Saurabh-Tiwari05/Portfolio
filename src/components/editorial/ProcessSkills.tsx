import { useEffect, useRef, useState, useMemo } from "react";

import type { ComponentType } from "react";

import { gsap, isReducedMotion } from "@/lib/gsap";

import { portfolio } from "@/data/portfolio";

import { useAppReady, useScrollRefresh } from "@/context/LenisContext";

// =====================================================
// TECHNOLOGY BRAND ICONS
// =====================================================

import {
  SiReact,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiGooglegemini,
  SiPython,
  SiGithub,
  SiCplusplus,
  SiC,
  SiNumpy,
  SiPandas,
  SiScikitlearn,
  SiRedux,
  SiHtml5,
  SiCss,
  SiFastapi,
  SiFlask,
  SiSpringboot,
  SiDocker,
  SiKaggle,
  SiHuggingface,
} from "react-icons/si";

import {
  FaJava,
  FaAws,
  FaDatabase,
  FaCode,
  FaServer,
  FaNetworkWired,
  FaChartLine,
  FaBrain,
} from "react-icons/fa";

import { BsStars, BsCpu } from "react-icons/bs";

// =====================================================
// TYPES
// =====================================================

type Skill = (typeof portfolio.skills)[number];

type SkillIconType = ComponentType<{
  size?: number;
  className?: string;
  "aria-hidden"?: boolean;
  focusable?: "true" | "false";
}>;

// =====================================================
// CENTRALIZED TECHNOLOGY ICON MAPPING
// =====================================================

const iconMap: Record<string, SkillIconType> = {
  // Programming languages

  python: SiPython,
  cpp: SiCplusplus,
  java: FaJava,
  javascript: SiJavascript,
  typescript: SiTypescript,
  sql: FaDatabase,
  c: SiC,

  // Artificial Intelligence / Machine Learning

  ml: FaBrain,
  dl: BsCpu,
  xai: FaChartLine,
  llm: BsStars,
  rag: FaNetworkWired,
  gemini: SiGooglegemini,

  // Data Science

  numpy: SiNumpy,
  pandas: SiPandas,
  sklearn: SiScikitlearn,
  matplotlib: FaChartLine,

  // Frontend

  react: SiReact,
  redux: SiRedux,
  html: SiHtml5,
  css: SiCss,
  tailwind: SiTailwindcss,

  // Backend

  fastapi: SiFastapi,
  flask: SiFlask,
  nodejs: SiNodedotjs,
  express: SiExpress,
  spring: SiSpringboot,
  api: FaServer,

  // Databases

  mysql: SiMysql,
  postgresql: SiPostgresql,
  mongodb: SiMongodb,

  // Tools and cloud

  github: SiGithub,
  docker: SiDocker,
  aws: FaAws,
  kaggle: SiKaggle,
  huggingface: SiHuggingface,

  // Computer Science fundamentals

  dsa: FaCode,
  dbms: FaDatabase,
  os: BsCpu,
};

// =====================================================
// ACCESSIBLE TECHNOLOGY ICON
//
// The adjacent skill name already identifies the
// technology, so these icons are decorative.
// =====================================================

function SkillIcon({ icon, abbr }: { icon?: string; abbr: string }) {
  const Icon = icon ? iconMap[icon] : undefined;

  return Icon ? (
    <Icon size={21} aria-hidden={true} focusable="false" />
  ) : (
    <span aria-hidden="true" className="font-mono text-[0.78rem] font-bold">
      {abbr}
    </span>
  );
}

// =====================================================
// WORKFLOW-RELATED TECHNOLOGIES
// =====================================================

const stepSkillHints: Record<number, string[]> = {
  0: ["Python", "Kaggle", "Pandas", "Data Structures & Algorithms"],

  1: ["SQL", "DBMS", "PostgreSQL", "MySQL", "REST APIs"],

  2: [
    "React",
    "Python",
    "FastAPI",
    "Node.js",
    "Gemini API",
    "RAG",
    "Machine Learning",
  ],

  3: ["Scikit-learn", "NumPy", "Matplotlib", "Explainable AI", "Deep Learning"],

  4: ["Git / GitHub", "Docker", "AWS"],
};

// =====================================================
// SKILL FILTER CATEGORIES
// =====================================================

const CATS = [
  "All",
  "Language",
  "Frontend",
  "Backend",
  "Database",
  "AI / ML",
  "Data Science",
  "Tools",
  "Core CS",
] as const;

type Category = (typeof CATS)[number];

const INITIAL_SKILLS = 12;

// =====================================================
// NORMALIZE SKILL CATEGORIES
// =====================================================

function catOf(skill: Skill): Category {
  switch (skill.cat) {
    case "Language":
      return "Language";

    case "Frontend":
    case "Styling":
      return "Frontend";

    case "Backend":
      return "Backend";

    case "Database":
      return "Database";

    case "AI / ML":
    case "AI / LLM":
      return "AI / ML";

    case "Data Science":
      return "Data Science";

    case "Core CS":
      return "Core CS";

    case "Tools":
    case "Cloud":
    case "AI Tools":
      return "Tools";

    default:
      return "Tools";
  }
}

// =====================================================
// MAIN PROCESS & SKILLS COMPONENT
// =====================================================

export function ProcessSkills() {
  const sectionRef = useRef<HTMLElement>(null);

  const hasInteracted = useRef(false);

  const ready = useAppReady();

  const totalSteps = portfolio.process.length;

  // ===================================================
  // COMPONENT STATE
  // ===================================================

  const [active, setActive] = useState(
    Math.min(2, Math.max(0, totalSteps - 1)),
  );

  const [filter, setFilter] = useState<Category>("All");

  const [showAll, setShowAll] = useState(false);

  // Synchronize scroll measurements when
  // dynamic content changes section dimensions.

  useScrollRefresh([active, filter, showAll]);

  // ===================================================
  // FILTERED SKILLS
  // ===================================================

  const filteredSkills = useMemo(() => {
    if (filter === "All") {
      return portfolio.skills;
    }

    return portfolio.skills.filter((skill) => catOf(skill) === filter);
  }, [filter]);

  // ===================================================
  // WORKFLOW-ASSOCIATED TECHNOLOGIES
  // ===================================================

  const highlighted = useMemo(
    () => new Set(stepSkillHints[active] ?? []),
    [active],
  );

  // ===================================================
  // SORT HIGHLIGHTED SKILLS FIRST
  // ===================================================

  const orderedSkills = useMemo(() => {
    return [...filteredSkills].sort(
      (a, b) =>
        Number(highlighted.has(b.name)) - Number(highlighted.has(a.name)),
    );
  }, [filteredSkills, highlighted]);

  // ===================================================
  // LIMIT INITIAL GRID SIZE
  // ===================================================

  const visibleSkills = useMemo(() => {
    return showAll ? orderedSkills : orderedSkills.slice(0, INITIAL_SKILLS);
  }, [orderedSkills, showAll]);

  const highlightedCount = useMemo(
    () =>
      portfolio.skills.filter((skill) => highlighted.has(skill.name)).length,
    [highlighted],
  );

  // ===================================================
  // OPTIMIZED SECTION ENTRANCE
  //
  // Initialize animations only when the section
  // approaches the viewport.
  //
  // No individual ScrollTrigger registrations.
  // ===================================================

  useEffect(() => {
    const root = sectionRef.current;

    if (
      !root ||
      !ready ||
      isReducedMotion() ||
      typeof IntersectionObserver === "undefined"
    ) {
      return;
    }

    const ctx = gsap.context(() => {}, root);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) {
          return;
        }

        observer.disconnect();

        if (isReducedMotion()) return;

        ctx.add(() => {
          // Section heading entrance.

          gsap.fromTo(
            "[data-ps-head] > *",
            {
              y: 14,
            },
            {
              y: 0,

              duration: 0.5,

              stagger: 0.06,

              ease: "power3.out",

              immediateRender: false,

              clearProps: "transform",
            },
          );

          // Workflow station entrance.

          const rows = root.querySelectorAll<HTMLElement>(".ps-row");

          if (!rows.length) return;

          gsap.fromTo(
            rows,
            {
              x: -10,
            },
            {
              x: 0,

              duration: 0.45,

              stagger: 0.05,

              ease: "power3.out",

              immediateRender: false,

              clearProps: "transform",
            },
          );
        });
      },
      {
        threshold: 0,

        rootMargin: "0px 0px -10% 0px",
      },
    );

    observer.observe(root);

    return () => {
      observer.disconnect();

      ctx.revert();
    };
  }, [ready]);

  // ===================================================
  // INTERACTION-DEPENDENT SKILL GRID ANIMATIONS
  //
  // Skip animations during initial page loading.
  // Animate only after visitor interactions.
  // ===================================================

  useEffect(() => {
    if (!ready || !hasInteracted.current || isReducedMotion()) {
      return;
    }

    const elements =
      sectionRef.current?.querySelectorAll<HTMLElement>(".skill-dot");

    if (!elements?.length) return;

    const tween = gsap.fromTo(
      elements,
      {
        scale: 0.97,
      },
      {
        scale: 1,

        duration: 0.22,

        stagger: 0.012,

        ease: "power2.out",

        immediateRender: false,

        overwrite: "auto",

        clearProps: "transform",
      },
    );

    return () => {
      tween.kill();

      gsap.set(elements, {
        clearProps: "transform",
      });
    };
  }, [visibleSkills, ready]);

  // ===================================================
  // WORKFLOW INTERACTION
  // ===================================================

  const selectStep = (index: number) => {
    if (index < 0 || index >= totalSteps) {
      return;
    }

    hasInteracted.current = true;

    setActive(index);
  };

  const previousStep = () => {
    if (!totalSteps) return;

    hasInteracted.current = true;

    setActive((value) => (value - 1 + totalSteps) % totalSteps);
  };

  const nextStep = () => {
    if (!totalSteps) return;

    hasInteracted.current = true;

    setActive((value) => (value + 1) % totalSteps);
  };

  // ===================================================
  // SKILL FILTER INTERACTION
  // ===================================================

  const handleFilter = (category: Category) => {
    hasInteracted.current = true;

    setFilter(category);

    setShowAll(false);
  };

  const toggleSkills = () => {
    hasInteracted.current = true;

    setShowAll((value) => !value);
  };

  if (!totalSteps) return null;

  // ===================================================
  // SHARED ACCESSIBILITY STYLES
  // ===================================================

  const focusClass = `
    focus-visible:outline-none
    focus-visible:ring-2
    focus-visible:ring-accent-text
  `;

  const darkFocusClass = `
    focus-visible:outline-none
    focus-visible:ring-2
    focus-visible:ring-accent
  `;

  // ===================================================
  // SECTION RENDERING
  // ===================================================

  return (
    <section
      ref={sectionRef}
      id="process"
      className="
        relative overflow-hidden

        bg-bg-light
        text-text-dark
      "
    >
      {/* ===========================================
          BACKGROUND TEXTURE
          =========================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.022]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[rgb(var(--accent-rgb)/0.12)]"
      />

      <div
        className="
          relative mx-auto

          max-w-[1400px]

          px-[4vw]

          pt-[72px]
          pb-[48px]
        "
      >
        {/* =========================================
            SECTION HEADING
            ========================================= */}

        <div
          data-ps-head
          className="
            mb-7 flex flex-wrap

            items-end justify-between gap-4

            border-b
            border-[rgb(var(--text-dark-rgb)/0.08)]

            pb-5
          "
        >
          <div>
            <span className="font-mono text-[0.72rem] tracking-[0.16em] text-accent-burgundy">
              02 — 03 / PROCESS × STACK
            </span>

            <h2
              className="
                mt-2 font-serif

                text-[clamp(1.9rem,4.4vw,3.1rem)]

                font-extrabold leading-tight

                tracking-[-0.02em]

                text-text-dark
              "
            >
              From blueprint <span className="text-accent-burgundy">to</span>{" "}
              <span className="text-accent-text">intelligent systems.</span>
            </h2>
          </div>

          <span
            className="
              hidden sm:inline-flex

              rounded-full

              bg-bg-card
              border
              border-[rgb(var(--text-dark-rgb)/0.10)]

              px-3 py-1.5

              font-mono text-[0.68rem]
              tracking-wide text-text-dark
            "
          >
            {String(active + 1).padStart(2, "0")}
            {" / "}
            {String(totalSteps).padStart(2, "0")}
            {" · "}
            {portfolio.process[active].title}
          </span>
        </div>

        {/* =========================================
            MAIN TWO-COLUMN LAYOUT
            ========================================= */}

        <div
          className="
            grid min-w-0

            items-start

            gap-5 lg:gap-6

            lg:grid-cols-[1.02fr_0.98fr]
          "
        >
          {/* =======================================
              LEFT — ENGINEERING BLUEPRINT
              ======================================= */}

          <div
            className="
              ps-blueprint relative min-w-0

              overflow-hidden

              rounded-[20px]

              bg-bg-card

              border
              border-[rgb(var(--accent-rgb)/0.14)]

              shadow-[0_12px_40px_rgb(0_0_0/0.06)]

              p-4 sm:p-5
            "
          >
            {/* Blueprint header */}

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[0.70rem] tracking-[0.14em] text-accent-burgundy">
                BLUEPRINT — {String(totalSteps).padStart(2, "0")} STATIONS
              </span>

              <span className="font-mono text-[0.66rem] text-text-muted">
                click to unfold
              </span>
            </div>

            {/* Grid paper texture */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage:
                  "linear-gradient(rgb(var(--text-dark-rgb)/0.18) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--text-dark-rgb)/0.14) 1px, transparent 1px)",

                backgroundSize: "18px 18px",

                maskImage:
                  "radial-gradient(ellipse at center, black 60%, transparent 85%)",
              }}
            />

            {/* =====================================
                WORKFLOW STATIONS
                ===================================== */}

            <div className="relative mt-5">
              {/* Vertical rail */}

              <div
                aria-hidden="true"
                className="
                  pointer-events-none

                  absolute bottom-2 left-[11px] top-2

                  hidden w-px sm:block

                  bg-[rgb(var(--text-dark-rgb)/0.09)]
                "
              />

              {/* Active rail */}

              <div
                aria-hidden="true"
                className="
                  pointer-events-none

                  absolute left-[11px] top-2

                  hidden w-px sm:block

                  bg-accent

                  transition-[height]
                  duration-500

                  motion-reduce:transition-none
                "
                style={{
                  height: `max(0px, calc(${
                    (active / Math.max(1, totalSteps - 1)) * 100
                  }% - 6px))`,
                }}
              />

              {/* Workflow cards */}

              <div className="flex flex-col gap-3">
                {portfolio.process.map((step, i) => {
                  const isActive = i === active;

                  const hints = stepSkillHints[i] ?? [];

                  return (
                    <button
                      key={step.num}
                      type="button"
                      aria-expanded={isActive}
                      onClick={() => selectStep(i)}
                      className={`
                        ps-row group relative

                        rounded-[14px]

                        border text-left

                        transition-[background-color,border-color,box-shadow]

                        duration-300
                        motion-reduce:transition-none

                        ${focusClass}

                        ${
                          isActive
                            ? "bg-bg-dark border-accent/[0.3] shadow-[0_10px_28px_rgb(0_0_0/0.18)]"
                            : "bg-bg-light border-[rgb(var(--accent-rgb)/0.14)] hover:bg-bg-card hover:border-[rgb(var(--text-dark-rgb)/0.14)]"
                        }
                      `}
                    >
                      {/* Rail indicator */}

                      <span
                        aria-hidden="true"
                        className={`
                          absolute left-[5px] top-[18px]

                          hidden h-[13px] w-[13px]
                          sm:grid place-items-center

                          rounded-full border-2

                          bg-bg-card

                          ${
                            isActive
                              ? "border-accent"
                              : "border-[rgb(var(--text-dark-rgb)/0.18)]"
                          }
                        `}
                      >
                        <span
                          className={`
                            h-[5px] w-[5px]

                            rounded-full

                            ${isActive ? "bg-accent" : "bg-transparent"}
                          `}
                        />
                      </span>

                      {/* Station layout */}

                      <span className="flex gap-3 px-4 py-4 sm:gap-4 sm:pl-9">
                        {/* Accessible station number */}

                        <span
                          className={`
                            shrink-0 select-none

                            font-serif

                            text-[2rem]
                            sm:text-[2.2rem]

                            font-extrabold leading-none

                            ${
                              isActive
                                ? "text-text-light-muted"
                                : "text-text-muted"
                            }
                          `}
                        >
                          {step.num}
                        </span>

                        {/* Station content */}

                        <span className="min-w-0 flex-1">
                          <span
                            className={`
                              block font-serif

                              text-[0.95rem]
                              sm:text-[1.02rem]

                              font-extrabold
                              leading-tight

                              tracking-[0.02em]

                              ${isActive ? "text-text-light" : "text-text-dark"}
                            `}
                          >
                            {step.title}
                          </span>

                          <span
                            className={`
                              mt-1 block

                              text-[0.84rem]

                              leading-[1.5]

                              ${
                                isActive
                                  ? "text-text-light-muted"
                                  : "overflow-hidden whitespace-nowrap text-ellipsis text-text-muted"
                              }
                            `}
                          >
                            {step.desc}
                          </span>

                          {/* Associated technologies */}

                          {isActive && (
                            <span className="mt-3 flex flex-wrap gap-1.5">
                              {hints.map((name) => (
                                <span
                                  key={name}
                                  className="
                                    rounded-full

                                    border
                                    border-text-light/[0.2]

                                    bg-text-light/[0.1]
                                    text-text-light

                                    px-2.5 py-1

                                    font-mono
                                    text-[0.62rem]

                                    font-bold
                                  "
                                >
                                  {name}
                                </span>
                              ))}
                            </span>
                          )}
                        </span>

                        {/* Expand indicator */}

                        <span
                          aria-hidden="true"
                          className={`
                            hidden sm:inline-flex

                            h-7 w-7 shrink-0

                            items-center justify-center

                            rounded-full border

                            text-[0.8rem]

                            ${
                              isActive
                                ? "bg-accent border-accent text-accent-ink"
                                : "bg-bg-card border-[rgb(var(--text-dark-rgb)/0.12)] text-text-dark"
                            }
                          `}
                        >
                          {isActive ? "−" : "+"}
                        </span>
                      </span>

                      {/* Active station accent */}

                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="
                            pointer-events-none

                            absolute bottom-0 left-0 top-0

                            w-[3px]

                            rounded-l-[14px]

                            bg-accent
                          "
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* =====================================
                WORKFLOW NAVIGATION
                ===================================== */}

            <div className="relative mt-4 flex items-center justify-between gap-3">
              <span className="font-mono text-[0.66rem] tracking-wide text-text-muted">
                Each station highlights related skills{" "}
                <span aria-hidden="true">→</span>
              </span>

              <div className="flex shrink-0 gap-1.5">
                <button
                  type="button"
                  onClick={previousStep}
                  aria-label="Previous workflow station"
                  className={`
                    grid h-11 w-11
                    place-items-center

                    rounded-full

                    border
                    border-[rgb(var(--text-dark-rgb)/0.12)]

                    bg-bg-card

                    text-text-dark

                    hover:border-accent

                    transition-colors
                    motion-reduce:transition-none

                    ${focusClass}
                  `}
                >
                  ‹
                </button>

                <button
                  type="button"
                  onClick={nextStep}
                  aria-label="Next workflow station"
                  className={`
                    grid h-11 w-11
                    place-items-center

                    rounded-full

                    bg-primary-button
                    text-primary-button-ink

                    hover:bg-primary-hover

                    transition-colors
                    motion-reduce:transition-none

                    ${focusClass}
                  `}
                >
                  ›
                </button>
              </div>
            </div>
          </div>

          {/* =======================================
              RIGHT — TECHNICAL STACK CONSTELLATION
              ======================================= */}

          <div
            className="
              relative min-w-0

              overflow-hidden

              rounded-[20px]

              bg-bg-dark
              text-text-light

              border
              border-[rgb(var(--accent-rgb)/0.14)]

              shadow-[0_18px_50px_rgb(0_0_0/0.2)]

              p-4 sm:p-5
            "
          >
            {/* Theme-aware radial glow */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none

                absolute -right-20 -top-20

                h-64 w-64 rounded-full

                bg-[radial-gradient(circle_at_center,rgb(var(--accent-rgb)/0.14),transparent_70%)]
              "
            />

            {/* Stack heading */}

            <div className="relative flex flex-wrap items-start justify-between gap-3">
              <div>
                <span className="font-mono text-[0.70rem] tracking-[0.14em] text-accent">
                  STACK CONSTELLATION
                </span>

                <h3 className="mt-1 font-serif text-[1.3rem] font-extrabold leading-tight">
                  Technologies behind my work.
                </h3>

                <p className="mt-2 text-[0.75rem] leading-relaxed text-text-light-muted">
                  {portfolio.skills.length} technologies, tools and CS
                  foundations.
                </p>
              </div>

              <span
                className="
                  rounded-full

                  bg-text-light/[0.1]
                  border border-text-light/[0.1]

                  px-2.5 py-1

                  font-mono text-[0.68rem]

                  tracking-wide
                "
              >
                {visibleSkills.length} shown
              </span>
            </div>

            {/* =====================================
                SKILL CATEGORY FILTERS
                ===================================== */}

            <div
              role="group"
              aria-label="Filter technical skills"
              className="
                relative mt-4 flex flex-wrap

                gap-1.5
              "
            >
              {CATS.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleFilter(category)}
                  aria-pressed={filter === category}
                  className={`
                    min-h-[32px]

                    rounded-full border

                    px-3 py-1.5

                    font-mono text-[0.65rem]

                    font-bold tracking-wide

                    transition-colors
                    motion-reduce:transition-none

                    ${darkFocusClass}

                    ${
                      filter === category
                        ? "bg-accent text-accent-ink border-accent"
                        : "bg-text-light/[0.05] text-text-light-muted border-text-light/[0.1] hover:bg-text-light/[0.15] hover:text-text-light"
                    }
                  `}
                >
                  {category.toUpperCase()}
                </button>
              ))}
            </div>

            {/* =====================================
                SKILLS GRID
                ===================================== */}

            <div className="relative mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {visibleSkills.map((skill) => {
                const lit = highlighted.has(skill.name);

                return (
                  <div
                    key={skill.name}
                    className={`
                      skill-dot group relative

                      flex min-w-0 flex-col

                      items-center justify-center

                      overflow-hidden

                      rounded-2xl border

                      p-3 text-center

                      transition-[background-color,border-color,box-shadow]

                      motion-reduce:transition-none

                      ${
                        lit
                          ? "bg-panel-light border-accent shadow-[0_8px_20px_rgb(var(--accent-rgb)/0.22)]"
                          : "bg-bg-light border-[rgb(var(--accent-rgb)/0.12)] hover:border-accent/[0.4]"
                      }
                    `}
                  >
                    {/* Active skill decorations */}

                    {lit && (
                      <>
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 top-0 h-0.5 bg-accent"
                        />

                        <span
                          aria-hidden="true"
                          className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-accent motion-safe:animate-pulse"
                        />
                      </>
                    )}

                    {/* Decorative technology icon */}

                    <div
                      aria-hidden="true"
                      className={`
                        mb-2 flex h-11 w-11 shrink-0

                        items-center justify-center

                        rounded-full

                        transition-colors
                        motion-reduce:transition-none

                        ${
                          lit
                            ? "bg-bg-dark text-accent"
                            : "bg-bg-dark text-text-light group-hover:bg-bg-dark-card"
                        }
                      `}
                    >
                      <SkillIcon icon={skill.icon} abbr={skill.abbr} />
                    </div>

                    {/* Technology name */}

                    <span
                      className="
                        break-words

                        text-[0.80rem]

                        font-bold leading-tight

                        text-text-dark
                      "
                    >
                      {skill.name}
                    </span>

                    {/* Improved category contrast */}

                    <span
                      className="
                        panel-caption

                        mt-1 font-mono

                        text-[0.65rem]

                        tracking-wide
                      "
                    >
                      {skill.cat}
                    </span>

                    {/* Accessible highlight information */}

                    {lit && (
                      <span className="sr-only">
                        Related to the selected workflow station
                      </span>
                    )}

                    {/* Learning status */}

                    {skill.icon === "rag" && (
                      <span
                        className="
                          mt-1 text-[0.62rem]

                          font-medium

                          text-accent-burgundy
                        "
                      >
                        In development
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Empty filter state */}

            {visibleSkills.length === 0 && (
              <div
                className="
                  mt-5 rounded-xl

                  border border-text-light/[0.1]

                  p-5 text-center

                  text-sm text-text-light-muted
                "
              >
                No skills in this category.
              </div>
            )}

            {/* =====================================
                EXPAND / COLLAPSE SKILLS
                ===================================== */}

            {filteredSkills.length > INITIAL_SKILLS && (
              <button
                type="button"
                onClick={toggleSkills}
                aria-expanded={showAll}
                className={`
                  relative mt-5 w-full

                  min-h-[44px]

                  rounded-full

                  border border-accent/[0.4]

                  px-4 py-3

                  font-mono text-[0.68rem]

                  font-bold tracking-wide

                  text-accent

                  hover:bg-accent
                  hover:text-accent-ink

                  transition-colors
                  motion-reduce:transition-none

                  ${darkFocusClass}
                `}
              >
                {showAll
                  ? "SHOW FEWER SKILLS ↑"
                  : `SHOW ALL ${filteredSkills.length} SKILLS ↓`}
              </button>
            )}

            {/* =====================================
                STACK FOOTER
                ===================================== */}

            <div
              className="
                relative mt-4 pt-3

                flex flex-wrap

                items-center justify-between gap-2

                border-t border-text-light/[0.1]

                font-mono text-[0.68rem]
              "
            >
              <span
                aria-live="polite"
                aria-atomic="true"
                className="tracking-wide text-text-light-muted"
              >
                {filter}
                {" · "}
                {visibleSkills.length}
                {" / "}
                {filteredSkills.length}
              </span>

              <span className="text-accent">
                {highlightedCount} related skills
              </span>
            </div>

            {/* Highlight explanation */}

            <div className="mt-3 flex items-center gap-2">
              <span
                aria-hidden="true"
                className="
                  h-2 w-2 shrink-0

                  rounded-full bg-accent
                "
              />

              <span className="text-[0.65rem] leading-relaxed text-text-light-muted">
                Accent highlights indicate technologies associated with the
                selected workflow station.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
