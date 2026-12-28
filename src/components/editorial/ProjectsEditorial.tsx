import { useEffect, useRef, useState } from "react";
import type { PointerEvent } from "react";

import { gsap, isReducedMotion } from "@/lib/gsap";
import { portfolio } from "@/data/portfolio";
import { Link } from "react-router-dom";

// =====================================================
// PROJECT TYPES
// =====================================================

type Project = {
  id: string;
  title: string;
  subtitle: string;
  desc: string;
  tags: string[];
  live?: string;
  github?: string;
  badge?: string;
  lang?: string;
  snippet?: string;
};

type ProjectDetails = {
  accent: string;
  category: string;
  features: string[];
  hero: string;
  symbol: string;
};

type Proj = Project & ProjectDetails;

// =====================================================
// PROJECT CONFIGURATION
// =====================================================

const projectDetails: Record<string, ProjectDetails> = {
  "01": {
    accent: "#C89B3C",
    category: "Cybersecurity · AI/ML",
    symbol: "盾",
    hero: "",
    features: [
      "Random Forest and Logistic Regression URL classifiers",
      "Character-level CNN for phishing detection",
      "URL intelligence and HTML/DOM analysis",
      "Brand impersonation signal analysis",
      "Explainable threat classification and risk scoring",
    ],
  },

  "02": {
    accent: "#A78BFA",
    category: "Developer Tools · RAG",
    symbol: "</>",
    hero: "",
    features: [
      "Repository ingestion and AST parsing in development",
      "Semantic chunking and vector indexing design",
      "Hybrid retrieval for grounded LLM responses",
      "Planned code dependency graphs and impact analysis",
      "Asynchronous processing architecture",
    ],
  },

  "03": {
    accent: "#60A5FA",
    category: "Generative AI · Full-Stack",
    symbol: "AI",
    hero: "",
    features: [
      "Resume-conditioned interview question generation",
      "Dynamic follow-up questions",
      "Voice-based interview experience",
      "Automated candidate response evaluation",
      "Persistent interview history",
      "JWT and Google OAuth authentication",
    ],
  },

  "04": {
    accent: "#5EEAD4",
    category: "Healthcare · Full-Stack",
    symbol: "+",
    hero: "",
    features: [
      "Role-based access for patients, doctors and administrators",
      "Appointment booking and status management",
      "Relational MySQL database operations",
      "Backend validation and interactive user interfaces",
    ],
  },

  "05": {
    accent: "#F9A8D4",
    category: "E-commerce · Beauty",
    symbol: "B",
    hero: "",
    features: [],
  },

  "06": {
    accent: "#86EFAC",
    category: "E-commerce · Plants",
    symbol: "P",
    hero: "",
    features: [],
  },
};

const defaultDetails: ProjectDetails = {
  accent: "#C89B3C",
  category: "Software Development",
  symbol: "</>",
  hero: "",
  features: [],
};

// Only featured projects appear on the homepage.

const featuredProjectIds = ["01", "02", "03", "04"];

const allProjects: Proj[] = [
  ...portfolio.projectsFeatured,
  ...portfolio.projectsSecondary,
]
  .filter((project) => featuredProjectIds.includes(project.id))
  .map((project: Project) => ({
    ...project,
    ...(projectDetails[project.id] ?? defaultDetails),
  }));

// =====================================================
// PROJECT VISUAL COMPONENT
// =====================================================

function ProjectVisual({ project }: { project: Proj }) {
  const [imageError, setImageError] = useState(false);

  const hasImage = Boolean(project.hero && !imageError);

  return (
    <div className="relative aspect-[16/10] overflow-hidden bg-near-black">
      {/* Conceptual fallback graphic */}

      {!hasImage && (
        <div
          aria-hidden="true"
          className="absolute inset-0 flex flex-col items-center justify-center"
        >
          {/* Background grid */}

          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage: `
                linear-gradient(${project.accent} 1px, transparent 1px),
                linear-gradient(90deg, ${project.accent} 1px, transparent 1px)
              `,
              backgroundSize: "24px 24px",
            }}
          />

          {/* Radial glow */}

          <div
            className="absolute inset-0"
            style={{
              background: `radial-gradient(
                ellipse at center,
                ${project.accent}20,
                transparent 70%
              )`,
            }}
          />

          {/* Project symbol */}

          <div
            className="
              relative flex h-24 w-24
              items-center justify-center

              rounded-2xl border

              font-mono font-bold text-[2.6rem]
            "
            style={{
              color: project.accent,
              borderColor: `${project.accent}55`,
              background: `${project.accent}12`,
            }}
          >
            {project.symbol}
          </div>

          <span className="relative mt-4 font-mono text-[0.65rem] tracking-[0.16em] text-text-light-muted">
            {project.title.toUpperCase()}
          </span>
        </div>
      )}

      {/* Actual project screenshot */}

      {hasImage && (
        <img
          src={project.hero}
          alt={`${project.title} application screenshot`}
          loading="lazy"
          decoding="async"
          onError={() => setImageError(true)}
          className="
            absolute inset-0 h-full w-full

            object-cover object-top

            transition-transform duration-700

            group-hover/hero:scale-[1.03]

            motion-reduce:transition-none
            motion-reduce:transform-none
          "
        />
      )}

      {/* Gradient overlay */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"
      />

      {/* Project status/category */}

      <span
        className="
          absolute left-2 top-2

          inline-flex items-center gap-1.5

          rounded-full

          border border-text-light/[0.1]
          bg-black/80

          sm:backdrop-blur

          px-2.5 py-1

          font-mono text-[0.60rem]
          tracking-wide text-white
        "
      >
        <span
          aria-hidden="true"
          className={`h-1.5 w-1.5 shrink-0 rounded-full ${
            project.live
              ? "bg-emerald-400 motion-safe:animate-pulse"
              : "bg-accent"
          }`}
        />

        {project.live ? "DEMO AVAILABLE" : (project.badge ?? project.category)}
      </span>

      {/* Project number */}

      <span
        className="
          absolute bottom-2 right-2

          rounded-full

          bg-bg-dark/[0.9]
          border border-text-light/[0.1]

          px-2 py-1

          font-mono text-[0.60rem]
          text-text-light-muted
        "
      >
        PROJECT / {project.id}
      </span>
    </div>
  );
}

// =====================================================
// MAIN PROJECTS SECTION
// =====================================================

export function ProjectsEditorial() {
  const sectionRef = useRef<HTMLElement>(null);

  const trackRef = useRef<HTMLDivElement>(null);

  const [active, setActive] = useState(0);

  // Carousel interaction references.

  const isDragging = useRef(false);

  const startX = useRef(0);

  const scrollStart = useRef(0);

  const dragDist = useRef(0);

  const hasSelectedProject = useRef(false);

  const totalProjects = allProjects.length;

  // ===================================================
  // OPTIMIZED SECTION ENTRANCE
  //
  // Initialize only when approaching the viewport.
  // No startup ScrollTrigger registration.
  // ===================================================

  useEffect(() => {
    const root = sectionRef.current;

    if (
      !root ||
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
          gsap.fromTo(
            "[data-proj-head] > *",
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
  }, []);

  // ===================================================
  // AUTOMATIC CAROUSEL CENTERING
  //
  // Skip initial geometry calculations.
  // Scroll only after project selection.
  // ===================================================

  useEffect(() => {
    if (!hasSelectedProject.current) {
      return;
    }

    const reducedMotion = isReducedMotion();

    const timeout = window.setTimeout(
      () => {
        const track = trackRef.current;

        const selectedCard = track?.querySelector<HTMLElement>(
          `[data-slab="${active}"]`,
        );

        if (!track || !selectedCard || isDragging.current) {
          return;
        }

        // Read geometry before updating scroll position.

        const trackRect = track.getBoundingClientRect();

        const cardRect = selectedCard.getBoundingClientRect();

        const targetLeft =
          track.scrollLeft +
          cardRect.left -
          trackRect.left -
          (track.clientWidth - selectedCard.clientWidth) / 2;

        const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);

        track.scrollTo({
          left: Math.max(0, Math.min(maxScroll, targetLeft)),

          behavior: reducedMotion ? "instant" : "smooth",
        });
      },
      reducedMotion ? 0 : 570,
    );

    return () => {
      window.clearTimeout(timeout);
    };
  }, [active]);

  // ===================================================
  // DESKTOP MOUSE DRAG INTERACTION
  // ===================================================

  const onDown = (event: PointerEvent<HTMLDivElement>) => {
    // Preserve native touch scrolling.

    if (event.pointerType !== "mouse" || event.button !== 0) {
      return;
    }

    const target = event.target;

    if (target instanceof Element && target.closest("a")) {
      return;
    }

    isDragging.current = true;

    dragDist.current = 0;

    startX.current = event.clientX;

    scrollStart.current = trackRef.current?.scrollLeft ?? 0;
  };

  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!isDragging.current || !trackRef.current) {
      return;
    }

    const dx = event.clientX - startX.current;

    dragDist.current = dx;

    if (Math.abs(dx) > 8) {
      trackRef.current.scrollLeft = scrollStart.current - dx;
    }
  };

  const onUp = () => {
    isDragging.current = false;
  };

  // ===================================================
  // PROJECT SELECTION
  // ===================================================

  const handleSelect = (index: number) => {
    if (index < 0 || index >= totalProjects) {
      return;
    }

    hasSelectedProject.current = true;

    dragDist.current = 0;

    setActive(index);
  };

  const previousProject = () => {
    if (!totalProjects) return;

    hasSelectedProject.current = true;

    dragDist.current = 0;

    setActive((previous) => (previous - 1 + totalProjects) % totalProjects);
  };

  const nextProject = () => {
    if (!totalProjects) return;

    hasSelectedProject.current = true;

    dragDist.current = 0;

    setActive((previous) => (previous + 1) % totalProjects);
  };

  if (!totalProjects) return null;

  // ===================================================
  // SECTION RENDERING
  // ===================================================

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative overflow-hidden bg-bg-dark text-text-light"
    >
      {/* Background texture */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Theme-aware background glow */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgb(var(--accent-rgb)/0.09),_transparent_60%)]"
      />

      <div className="relative mx-auto max-w-[1400px] px-[4vw] pt-[84px] pb-[40px]">
        {/* =========================================
            SECTION HEADING
            ========================================= */}

        <div
          data-proj-head
          className="
            flex flex-wrap items-end justify-between

            gap-4 mb-8 pb-4

            border-b border-[rgb(var(--accent-rgb)/0.14)]
          "
        >
          <div>
            <span className="mb-1.5 block font-mono text-[0.78rem] tracking-[0.12em] text-accent">
              01 / PROJECTS
            </span>

            <h2 className="font-serif text-[clamp(2rem,4vw,3.4rem)] font-extrabold leading-none tracking-[0.01em] text-text-light">
              SELECTED <span className="text-accent">WORKS</span>
            </h2>

            <span className="mt-2 block font-mono text-[0.65rem] tracking-[0.18em] text-text-light-muted">
              {String(totalProjects).padStart(2, "0")}
              {" — "}
              AI/ML & SOFTWARE ENGINEERING
            </span>
          </div>

          <a
            href={portfolio.github}
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex items-center gap-1.5

              font-mono text-[0.72rem]
              sm:text-[0.78rem]

              font-bold tracking-wide

              text-accent hover:text-text-light-muted

              transition-colors
              motion-reduce:transition-none
            "
          >
            GITHUB REPO INDEX
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        {/* =========================================
            EXPANDABLE PROJECT CAROUSEL
            ========================================= */}

        <div
          ref={trackRef}
          role="group"
          aria-label="Featured project carousel"
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerLeave={onUp}
          onPointerCancel={onUp}
          onClickCapture={(event) => {
            // Prevent a mouse drag from also
            // activating a project button.

            if (event.detail !== 0 && Math.abs(dragDist.current) > 8) {
              event.preventDefault();

              event.stopPropagation();
            }

            dragDist.current = 0;
          }}
          className="
            flex gap-3 sm:gap-4

            overflow-x-auto scrollbar-none

            snap-x snap-mandatory

            py-2

            -mx-[4vw] px-[4vw]

            sm:mx-0 sm:px-0
          "
          style={{
            scrollbarWidth: "none",
            cursor: "grab",
          }}
        >
          {allProjects.map((project, index) => {
            const isActive = index === active;

            return (
              <article
                key={project.id}
                data-slab={index}
                aria-label={project.title}
                className={`
                  group relative shrink-0

                  snap-center overflow-hidden

                  rounded-[18px] border

                  transition-[flex-basis,border-color,box-shadow]

                  duration-[560ms]
                  ease-[cubic-bezier(0.22,1,0.36,1)]

                  motion-reduce:transition-none

                  ${
                    isActive
                      ? "basis-[88vw] sm:basis-[78%] xl:basis-[65%] shadow-[0_24px_60px_rgba(0,0,0,0.5),0_0_32px_rgb(var(--accent-rgb)/0.12)] border-[rgb(var(--accent-rgb)/0.42)]"
                      : "basis-[76px] sm:basis-[100px] border-[rgb(var(--accent-rgb)/0.14)] hover:border-[rgb(var(--accent-rgb)/0.4)]"
                  }
                `}
                style={{
                  height: 570,

                  background: isActive
                    ? "var(--bg-dark-card)"
                    : "var(--bg-dark)",
                }}
              >
                {/* =================================
                    COLLAPSED PROJECT
                    ================================= */}

                {!isActive && (
                  <button
                    type="button"
                    onClick={() => handleSelect(index)}
                    onKeyDown={() => {
                      dragDist.current = 0;
                    }}
                    aria-label={`Expand ${project.title}`}
                    aria-expanded={false}
                    className="
                      absolute inset-0

                      flex h-full w-full flex-col

                      items-center justify-between

                      py-6 px-3

                      cursor-pointer

                      bg-transparent border-0

                      text-left

                      focus-visible:outline-none
                      focus-visible:ring-2
                      focus-visible:ring-inset
                      focus-visible:ring-accent
                    "
                    style={{
                      writingMode: "vertical-rl",
                    }}
                  >
                    <span
                      className="
                        font-mono text-[0.62rem]

                        tracking-[0.12em]

                        rotate-180
                      "
                      style={{
                        color: project.accent,
                      }}
                    >
                      {project.badge ?? project.category}
                    </span>

                    <span
                      className="
                        font-serif
                        text-[clamp(1.05rem,2vw,1.55rem)]

                        font-extrabold tracking-tight

                        text-text-light

                        rotate-180 whitespace-nowrap
                      "
                    >
                      {project.title.toUpperCase()}
                    </span>

                    {/* Improved number contrast */}

                    <span
                      className="
                        font-serif text-[2.2rem]

                        font-extrabold leading-none

                        text-text-light-muted
                      "
                    >
                      {project.id}
                    </span>
                  </button>
                )}

                {/* =================================
                    EXPANDED PROJECT
                    ================================= */}

                {isActive && (
                  <div className="absolute inset-0 flex">
                    {/* ===============================
                        DESKTOP PROJECT VISUAL
                        =============================== */}

                    <div
                      className="
                        relative hidden lg:flex

                        w-[38%] flex-col

                        overflow-hidden

                        border-r
                        border-[rgb(var(--accent-rgb)/0.12)]

                        bg-bg-dark

                        p-4 xl:p-5
                      "
                    >
                      <div
                        aria-hidden="true"
                        className="absolute -right-8 -top-8 h-32 w-32 rounded-full opacity-[0.08]"
                        style={{
                          background: project.accent,
                        }}
                      />

                      <span className="font-mono text-[0.64rem] tracking-[0.14em] text-accent">
                        {project.id} — PROJECT OVERVIEW
                      </span>

                      {/* Browser-style image container */}

                      <div
                        className="
                          group/hero relative mt-4

                          overflow-hidden rounded-xl

                          border
                          border-[rgb(var(--accent-rgb)/0.16)]

                          bg-near-black

                          shadow-[0_12px_30px_rgba(0,0,0,0.35)]
                        "
                      >
                        <div className="flex items-center gap-1.5 px-3 py-2 border-b border-[rgb(var(--accent-rgb)/0.10)] bg-bg-dark">
                          <span
                            aria-hidden="true"
                            className="h-2 w-2 shrink-0 rounded-full bg-[#FF5F56]"
                          />

                          <span
                            aria-hidden="true"
                            className="h-2 w-2 shrink-0 rounded-full bg-[#FFBD2E]"
                          />

                          <span
                            aria-hidden="true"
                            className="h-2 w-2 shrink-0 rounded-full bg-[#27CA3F]"
                          />

                          <span className="ml-auto truncate font-mono text-[0.60rem] tracking-wide text-text-light-muted">
                            {project.snippet ?? project.title}
                          </span>
                        </div>

                        <ProjectVisual key={project.id} project={project} />
                      </div>

                      <div className="mt-5">
                        <span className="font-mono text-[0.62rem] tracking-[0.14em] text-text-light-muted">
                          PROJECT DOMAIN
                        </span>

                        <p className="mt-2 text-sm text-text-light-muted">
                          {project.category}
                        </p>
                      </div>

                      {/* Repeated decorative project ID */}

                      <span
                        aria-hidden="true"
                        className="
                          pointer-events-none

                          absolute bottom-3 right-4

                          font-serif text-[5rem]
                          font-extrabold leading-none

                          text-text-light-muted

                          select-none
                        "
                      >
                        {project.id}
                      </span>
                    </div>

                    {/* ===============================
                        PROJECT DETAILS
                        =============================== */}

                    <div
                      data-lenis-prevent
                      className="
                        flex min-w-0 flex-1 flex-col

                        overflow-y-auto
                        overscroll-contain
                        scrollbar-none

                        p-4 sm:p-6
                      "
                    >
                      {/* Project heading */}

                      <div className="min-w-0">
                        <span className="font-mono text-[0.66rem] tracking-[0.12em] text-accent">
                          {project.lang ??
                            project.tags.join(" · ").toUpperCase()}
                        </span>

                        <h3 className="mt-2 break-words font-serif text-[1.55rem] sm:text-[1.8rem] font-extrabold leading-tight text-text-light">
                          {project.title}
                        </h3>

                        <span className="mt-1 block font-serif italic text-[0.9rem] text-accent">
                          {project.subtitle}
                        </span>
                      </div>

                      {/* Project category and status */}

                      <div className="mt-3 flex flex-wrap gap-2">
                        <span
                          className="
                            inline-flex items-center gap-1.5

                            rounded-full

                            bg-bg-dark
                            border
                            border-[rgb(var(--accent-rgb)/0.14)]

                            px-2.5 py-1

                            font-mono text-[0.65rem]
                            text-text-light-muted
                          "
                        >
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{
                              background: project.accent,
                            }}
                          />

                          {project.category}
                        </span>

                        {project.badge && (
                          <span className="inline-flex rounded-full border border-[rgb(var(--accent-rgb)/0.22)] bg-[rgb(var(--accent-rgb)/0.12)] px-2.5 py-1 font-mono text-[0.62rem] tracking-wide text-accent">
                            {project.badge}
                          </span>
                        )}
                      </div>

                      {/* Mobile project visual */}

                      <div className="relative mt-4 shrink-0 overflow-hidden rounded-xl border border-[rgb(var(--accent-rgb)/0.16)] bg-near-black lg:hidden">
                        <ProjectVisual key={project.id} project={project} />
                      </div>

                      {/* Description */}

                      <p className="mt-4 text-[0.88rem] leading-[1.7] text-text-light-muted">
                        {project.desc}
                      </p>

                      {/* Technical features */}

                      {project.features.length > 0 && (
                        <div className="mt-4 border-t border-[rgb(var(--accent-rgb)/0.12)] pt-4">
                          <span className="font-mono text-[0.62rem] tracking-[0.14em] text-text-light-muted">
                            TECHNICAL HIGHLIGHTS
                          </span>

                          <ul className="mt-2 space-y-2">
                            {project.features.map((feature) => (
                              <li
                                key={feature}
                                className="flex gap-2 text-[0.82rem] leading-[1.5] text-text-light-muted"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-[7px] h-1 w-1 shrink-0 rounded-full"
                                  style={{
                                    background: project.accent,
                                  }}
                                />

                                {feature}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Technology stack */}

                      <div className="mt-5">
                        <span className="font-mono text-[0.62rem] tracking-[0.14em] text-text-light-muted">
                          TECHNOLOGY STACK / DOMAIN
                        </span>

                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="
                                rounded-full

                                bg-bg-dark
                                border
                                border-[rgb(var(--accent-rgb)/0.14)]

                                px-2.5 py-1

                                font-mono text-[0.64rem]
                                text-text-light-muted
                              "
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Actual project links */}

                      {(project.live || project.github) && (
                        <div className="mt-auto flex flex-wrap gap-2 pt-5 pb-1">
                          {project.live && (
                            <a
                              href={project.live}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="
                                rounded-full

                                bg-accent text-accent-ink

                                px-4 py-2

                                text-xs font-bold

                                hover:bg-accent-hover

                                transition-colors
                              "
                            >
                              LIVE DEMO <span aria-hidden="true">↗</span>
                            </a>
                          )}

                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="
                                rounded-full

                                border
                                border-[rgb(var(--accent-rgb)/0.22)]

                                px-4 py-2

                                text-xs font-bold
                                text-text-light

                                hover:border-accent

                                transition-colors
                              "
                            >
                              SOURCE CODE <span aria-hidden="true">↗</span>
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Active project accent border */}

                <div
                  aria-hidden="true"
                  className={`
                    pointer-events-none

                    absolute bottom-0 left-0 top-0

                    w-[3px]

                    transition-opacity
                    motion-reduce:transition-none

                    ${isActive ? "opacity-100" : "opacity-0"}
                  `}
                  style={{
                    background: project.accent,
                  }}
                />
              </article>
            );
          })}
        </div>

        {/* =========================================
            CAROUSEL CONTROLS
            ========================================= */}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          {/* Project counter */}

          <div className="flex items-center gap-3">
            <span
              aria-live="polite"
              aria-atomic="true"
              className="font-mono text-[0.68rem] tracking-[0.14em] text-text-light-muted"
            >
              {String(active + 1).padStart(2, "0")}
              {" / "}
              {String(totalProjects).padStart(2, "0")}
            </span>

            <div
              aria-hidden="true"
              className="hidden h-px w-16 bg-[rgb(var(--accent-rgb)/0.18)] sm:block"
            />

            <span className="hidden font-mono text-[0.68rem] tracking-wide text-text-light-muted sm:inline">
              {allProjects[active].subtitle}
            </span>
          </div>

          {/* Navigation buttons */}

          <div className="flex items-center gap-2">
            {/* Project indicators */}

            <div className="mr-2 hidden gap-1.5 sm:flex">
              {allProjects.map((project, index) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => handleSelect(index)}
                  aria-label={`View ${project.title}`}
                  aria-pressed={index === active}
                  className="
                    flex h-8 items-center

                    rounded-sm

                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-accent
                  "
                >
                  <span
                    aria-hidden="true"
                    className={`
                      h-1 rounded-full

                      transition-[width,background-color]

                      motion-reduce:transition-none

                      ${
                        index === active
                          ? "w-8 bg-accent"
                          : "w-5 bg-text-light/[0.2] hover:bg-text-light/[0.4]"
                      }
                    `}
                  />
                </button>
              ))}
            </div>

            {/* Previous project */}

            <button
              type="button"
              onClick={previousProject}
              aria-label="Previous project"
              className="
                grid h-11 w-11
                place-items-center

                rounded-full

                border border-text-light/[0.15]

                bg-text-light/[0.05]
                text-text-light

                text-xl

                hover:bg-accent
                hover:text-accent-ink

                transition-colors
                motion-reduce:transition-none

                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-accent
              "
            >
              ‹
            </button>

            {/* Next project */}

            <button
              type="button"
              onClick={nextProject}
              aria-label="Next project"
              className="
                grid h-11 w-11
                place-items-center

                rounded-full

                bg-accent text-accent-ink

                text-xl

                hover:bg-accent-hover

                transition-colors
                motion-reduce:transition-none

                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-text-light
              "
            >
              ›
            </button>
          </div>
        </div>

        {/* =========================================
            CAROUSEL PROGRESS
            ========================================= */}

        <div
          role="progressbar"
          aria-label="Project position"
          aria-valuenow={active + 1}
          aria-valuemin={1}
          aria-valuemax={totalProjects}
          className="mt-2 h-1 w-full overflow-hidden rounded-full bg-text-light/[0.1]"
        >
          <div
            className="
              h-full bg-accent

              transition-[width]
              duration-500 ease-out

              motion-reduce:transition-none
            "
            style={{
              width: `${((active + 1) / totalProjects) * 100}%`,
            }}
          />
        </div>

        {/* Interaction hint */}

        <div className="mt-4 text-center font-mono text-[0.62rem] tracking-[0.12em] text-text-light-muted">
          SELECT A PROJECT TO EXPLORE ITS TECHNICAL DETAILS
        </div>

        {/* Complete project archive */}

        <div className="mt-8 flex justify-center">
          <Link
            to="/archive#projects"
            className="
              inline-flex items-center gap-3

              min-h-[44px]

              rounded-full
              border border-accent/[0.4]

              px-7 py-3

              font-mono text-[0.75rem]

              font-bold tracking-[0.12em]

              text-accent

              hover:bg-accent
              hover:text-accent-ink

              transition-colors
              motion-reduce:transition-none

              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-accent
            "
          >
            VIEW ALL PROJECTS
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
