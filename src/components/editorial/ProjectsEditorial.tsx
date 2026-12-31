import { useEffect, useRef, useState } from "react";
import type { PointerEvent } from "react";
import { Link } from "react-router-dom";
import { gsap, isReducedMotion } from "@/lib/gsap";
import { portfolio } from "@/data/portfolio";

// =====================================================
// PROJECT DATA AND PRESENTATION
// =====================================================

type Project = {
  id: string;
  title: string;
  subtitle: string;
  desc: string;
  tags: string[];
  image?: string;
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

const AUTOPLAY_DELAY = 8000;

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

// Change this list only when changing which projects are featured.
const featuredProjectIds = portfolio.featuredProjectIds;

// Only absolute HTTP(S) links are rendered as external project actions.
function externalUrl(value?: string): string | undefined {
  if (!value?.trim()) return undefined;
  try {
    const url = new URL(value.trim());
    return url.protocol === "https:" || url.protocol === "http:"
      ? url.href
      : undefined;
  } catch {
    return undefined;
  }
}

const allProjects: Proj[] = [
  ...portfolio.projectsFeatured,
  ...portfolio.projectsSecondary,
]
  .filter((project) => featuredProjectIds.includes(project.id))
  .map((project: Project) => {
    const details = projectDetails[project.id] ?? defaultDetails;
    return {
      ...project,
      ...details,
      hero: project.image?.trim() || details.hero,
      live: externalUrl(project.live),
      github: externalUrl(project.github),
    };
  });

// =====================================================
// PROJECT COVER
// =====================================================

function ProjectVisual({ project }: { project: Proj }) {
  const [imageError, setImageError] = useState(false);
  const hasImage = Boolean(project.hero && !imageError);

  return (
    <div className="relative aspect-video overflow-hidden bg-near-black">
      {!hasImage && (
        <div
          aria-hidden="true"
          className="absolute inset-0 flex flex-col items-center justify-center"
        >
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage: `linear-gradient(${project.accent} 1px, transparent 1px), linear-gradient(90deg, ${project.accent} 1px, transparent 1px)`,
              backgroundSize: "24px 24px",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background: `radial-gradient(ellipse at center, ${project.accent}20, transparent 70%)`,
            }}
          />
          <div
            className="relative flex h-20 w-20 items-center justify-center rounded-2xl border font-mono text-[2.2rem] font-bold"
            style={{
              color: project.accent,
              borderColor: `${project.accent}55`,
              background: `${project.accent}12`,
            }}
          >
            {project.symbol}
          </div>
          <span className="relative mt-3 text-center font-mono text-[0.65rem] tracking-[0.16em] text-text-light-muted">
            {project.title.toUpperCase()}
          </span>
        </div>
      )}
      {hasImage && (
        <img
          src={project.hero}
          alt={`${project.title} project cover`}
          loading="lazy"
          decoding="async"
          draggable={false}
          onError={() => setImageError(true)}
          className="absolute inset-0 h-full w-full object-contain transition-transform duration-700 motion-safe:group-hover/hero:scale-[1.03] motion-reduce:transition-none"
        />
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 to-transparent"
      />
      <span className="absolute left-2 top-2 inline-flex max-w-[calc(100%-1rem)] items-center gap-1.5 rounded-full border border-white/10 bg-black/80 px-2.5 py-1 font-mono text-[0.60rem] tracking-wide text-white">
        <span
          aria-hidden="true"
          className={`h-1.5 w-1.5 shrink-0 rounded-full ${project.live ? "bg-emerald-400" : "bg-accent"}`}
        />
        {project.live ? "DEMO AVAILABLE" : (project.badge ?? project.category)}
      </span>
      <span className="absolute bottom-2 right-2 rounded-full border border-white/10 bg-black/80 px-2 py-1 font-mono text-[0.60rem] text-white">
        PROJECT / {project.id}
      </span>
    </div>
  );
}

function ProjectLinks({ project }: { project: Proj }) {
  if (!project.live && !project.github) return null;
  const base =
    "group/link inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg-dark";
  const arrow = (
    <span
      aria-hidden="true"
      className="transition-transform duration-300 motion-safe:group-hover/link:-translate-y-0.5 motion-safe:group-hover/link:translate-x-0.5 motion-reduce:transition-none"
    >
      ↗
    </span>
  );
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {project.live && (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Live demo of ${project.title} (opens in a new tab)`}
          className={`${base} bg-accent text-accent-ink hover:bg-accent-hover`}
        >
          LIVE DEMO {arrow}
        </a>
      )}
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Source code for ${project.title} (opens in a new tab)`}
          className={`${base} border border-accent/40 text-text-light hover:border-accent hover:bg-text-light/[0.07]`}
        >
          SOURCE CODE {arrow}
        </a>
      )}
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
  const [autoplay, setAutoplay] = useState(() => !isReducedMotion());
  const [reducedMotion, setReducedMotion] = useState(() => isReducedMotion());
  const [visible, setVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(
    () => typeof document !== "undefined" && !document.hidden,
  );
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const selectedOnce = useRef(false);
  const drag = useRef({ down: false, startX: 0, scrollStart: 0, distance: 0 });
  const totalProjects = allProjects.length;

  // Pause animation for OS reduced-motion preference and hidden tabs.
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => {
      setReducedMotion(media.matches);
      if (media.matches) setAutoplay(false);
    };
    const updateVisibility = () => setPageVisible(!document.hidden);
    media.addEventListener("change", updateMotion);
    document.addEventListener("visibilitychange", updateVisibility);
    updateMotion();
    updateVisibility();
    return () => {
      media.removeEventListener("change", updateMotion);
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  // Only rotate while the carousel itself is meaningfully visible.
  useEffect(() => {
    const track = trackRef.current;
    if (!track || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(
          Boolean(entry?.isIntersecting && entry.intersectionRatio >= 0.25),
        );
      },
      { threshold: [0, 0.25] },
    );
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  // Preserve the original lightweight section entrance animation.
  useEffect(() => {
    const root = sectionRef.current;
    if (
      !root ||
      isReducedMotion() ||
      typeof IntersectionObserver === "undefined"
    )
      return;
    const ctx = gsap.context(() => {}, root);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        if (isReducedMotion()) return;
        ctx.add(() => {
          gsap.fromTo(
            "[data-proj-head] > *",
            { y: 14 },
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
      { threshold: 0, rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(root);
    return () => {
      observer.disconnect();
      ctx.revert();
    };
  }, []);

  const rotating =
    autoplay &&
    !reducedMotion &&
    visible &&
    pageVisible &&
    !hovered &&
    !focused &&
    totalProjects > 1;

  useEffect(() => {
    if (!rotating) return;
    const timer = window.setTimeout(() => {
      selectedOnce.current = true;
      setActive((previous) => (previous + 1) % totalProjects);
    }, AUTOPLAY_DELAY);
    return () => window.clearTimeout(timer);
  }, [rotating, active, totalProjects]);

  // Scroll horizontally only. Never call scrollIntoView, which can move the page.
  useEffect(() => {
    if (!selectedOnce.current) return;
    const timer = window.setTimeout(
      () => {
        const track = trackRef.current;
        const card = track?.querySelector<HTMLElement>(
          `[data-slab="${active}"]`,
        );
        if (!track || !card || drag.current.down) return;
        const left =
          track.scrollLeft +
          card.getBoundingClientRect().left -
          track.getBoundingClientRect().left -
          (track.clientWidth - card.clientWidth) / 2;
        track.scrollTo({
          left: Math.max(
            0,
            Math.min(track.scrollWidth - track.clientWidth, left),
          ),
          behavior: reducedMotion ? "instant" : "smooth",
        });
      },
      reducedMotion ? 0 : 570,
    );
    return () => window.clearTimeout(timer);
  }, [active, reducedMotion]);

  function selectProject(index: number) {
    if (index < 0 || index >= totalProjects) return;
    setAutoplay(false); // Explicit Play resumes after manual selection.
    selectedOnce.current = true;
    drag.current.distance = 0;
    setActive(index);
  }

  function onDown(event: PointerEvent<HTMLDivElement>) {
    drag.current.distance = 0;
    if (event.pointerType !== "mouse") {
      setAutoplay(false); // Do not rotate while a touch visitor reads or scrolls.
      return;
    }
    if (
      event.button !== 0 ||
      (event.target instanceof Element && event.target.closest("a"))
    )
      return;
    drag.current = {
      down: true,
      startX: event.clientX,
      scrollStart: trackRef.current?.scrollLeft ?? 0,
      distance: 0,
    };
  }

  function onMove(event: PointerEvent<HTMLDivElement>) {
    if (!drag.current.down || !trackRef.current) return;
    if (!(event.buttons & 1)) {
      drag.current.down = false;
      return;
    }
    const dx = event.clientX - drag.current.startX;
    drag.current.distance = dx;
    if (Math.abs(dx) > 8) {
      setAutoplay(false);
      trackRef.current.scrollLeft = drag.current.scrollStart - dx;
    }
  }

  const onUp = () => {
    drag.current.down = false;
  };
  if (!totalProjects) return null;

  const controlClass =
    "grid h-11 w-11 shrink-0 place-items-center rounded-full border border-text-light/20 bg-text-light/[0.05] text-text-light text-xl transition-colors hover:bg-accent hover:text-accent-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent motion-reduce:transition-none";

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative overflow-hidden bg-bg-dark text-text-light"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgb(var(--accent-rgb)/0.09),_transparent_60%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
      <div className="relative mx-auto max-w-[1400px] px-[4vw] pb-[40px] pt-[84px]">
        <div
          data-proj-head
          className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-accent/15 pb-4"
        >
          <div>
            <span className="mb-1.5 block font-mono text-[0.78rem] tracking-[0.12em] text-accent">
              01 / PROJECTS
            </span>
            <h2 className="font-serif text-[clamp(2rem,4vw,3.4rem)] font-extrabold leading-none tracking-[0.01em] text-text-light">
              SELECTED <span className="text-accent">WORKS</span>
            </h2>
            <span className="mt-2 block font-mono text-[0.65rem] tracking-[0.18em] text-text-light-muted">
              {String(totalProjects).padStart(2, "0")} — AI/ML &amp; SOFTWARE
              ENGINEERING
            </span>
          </div>
          <a
            href={portfolio.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-[0.72rem] font-bold tracking-wide text-accent transition-colors hover:text-text-light-muted motion-reduce:transition-none"
          >
            GITHUB REPO INDEX <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div
          onPointerEnter={(event) => {
            if (event.pointerType === "mouse") setHovered(true);
          }}
          onPointerLeave={() => setHovered(false)}
          onFocusCapture={() => setFocused(true)}
          onBlurCapture={(event) => {
            if (
              !event.currentTarget.contains(event.relatedTarget as Node | null)
            )
              setFocused(false);
          }}
        >
          {/* No fixed card height, no nested vertical scrolling, no scroll interception. */}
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
              if (event.detail !== 0 && Math.abs(drag.current.distance) > 8) {
                event.preventDefault();
                event.stopPropagation();
              }
              drag.current.distance = 0;
            }}
            className="-mx-[4vw] flex items-stretch gap-3 overflow-x-auto overscroll-x-contain px-[4vw] py-2 sm:mx-0 sm:gap-4 sm:px-0"
            style={{ scrollbarWidth: "none", touchAction: "pan-x pan-y" }}
          >
            {allProjects.map((project, index) => {
              const isActive = index === active;
              return (
                <article
                  key={project.id}
                  data-slab={index}
                  aria-label={project.title}
                  className={`group relative min-w-0 shrink-0 overflow-hidden rounded-[18px] border transition-[flex-basis,border-color,box-shadow] duration-[560ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${isActive ? "basis-[88vw] border-accent/40 shadow-[0_12px_32px_rgba(0,0,0,0.28)] sm:basis-[78%] xl:basis-[65%]" : "basis-[76px] border-accent/15 hover:border-accent/40 sm:basis-[100px]"}`}
                  style={{
                    background: isActive
                      ? "var(--bg-dark-card)"
                      : "var(--bg-dark)",
                  }}
                >
                  {!isActive && (
                    <button
                      type="button"
                      onClick={() => selectProject(index)}
                      aria-label={`Expand ${project.title}`}
                      aria-expanded={false}
                      className="absolute inset-0 flex h-full w-full flex-col items-center justify-between gap-4 border-0 bg-transparent px-3 py-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
                      style={{ writingMode: "vertical-rl" }}
                    >
                      <span
                        className="rotate-180 font-mono text-[0.62rem] tracking-[0.12em]"
                        style={{ color: project.accent }}
                      >
                        {project.badge ?? project.category}
                      </span>
                      <span className="rotate-180 whitespace-nowrap font-serif text-[clamp(1.05rem,2vw,1.55rem)] font-extrabold tracking-tight text-text-light">
                        {project.title.toUpperCase()}
                      </span>
                      <span className="font-serif text-[2.2rem] font-extrabold leading-none text-text-light-muted">
                        {project.id}
                      </span>
                    </button>
                  )}
                  {isActive && (
                    <div className="grid min-w-0 lg:grid-cols-[38%_minmax(0,1fr)]">
                      <div className="relative min-w-0 border-b border-accent/15 bg-bg-dark p-4 lg:border-b-0 lg:border-r xl:p-5">
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full opacity-[0.08]"
                          style={{ background: project.accent }}
                        />
                        <span className="font-mono text-[0.64rem] tracking-[0.14em] text-accent">
                          {project.id} — PROJECT OVERVIEW
                        </span>
                        <div className="group/hero relative mt-4 overflow-hidden rounded-xl border border-accent/20 bg-near-black shadow-[0_12px_30px_rgba(0,0,0,0.25)]">
                          <div className="flex items-center gap-1.5 border-b border-accent/10 bg-bg-dark px-3 py-2">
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
                          <ProjectVisual
                            key={`${project.id}:${project.hero}`}
                            project={project}
                          />
                        </div>
                        <div className="mt-5 hidden lg:block">
                          <span className="font-mono text-[0.62rem] tracking-[0.14em] text-text-light-muted">
                            PROJECT DOMAIN
                          </span>
                          <p className="mt-2 text-sm text-text-light-muted">
                            {project.category}
                          </p>
                        </div>
                      </div>
                      <div className="min-w-0 p-4 sm:p-6">
                        <span className="break-words font-mono text-[0.66rem] tracking-[0.12em] text-accent">
                          {project.lang ??
                            project.tags.join(" · ").toUpperCase()}
                        </span>
                        <h3 className="mt-2 break-words font-serif text-[1.55rem] font-extrabold leading-tight text-text-light sm:text-[1.8rem]">
                          {project.title}
                        </h3>
                        <span className="mt-1 block font-serif text-[0.9rem] italic text-accent">
                          {project.subtitle}
                        </span>
                        <div className="mt-3 flex flex-wrap gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/15 bg-bg-dark px-2.5 py-1 font-mono text-[0.65rem] text-text-light-muted">
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 shrink-0 rounded-full"
                              style={{ background: project.accent }}
                            />
                            {project.category}
                          </span>
                          {project.badge && (
                            <span className="rounded-full border border-accent/25 bg-accent/10 px-2.5 py-1 font-mono text-[0.62rem] tracking-wide text-accent">
                              {project.badge}
                            </span>
                          )}
                        </div>
                        {/* Actions are near the heading, not buried below long details. */}
                        <ProjectLinks project={project} />
                        <p className="mt-4 break-words text-[0.88rem] leading-[1.7] text-text-light-muted">
                          {project.desc}
                        </p>
                        {project.features.length > 0 && (
                          <div className="mt-4 border-t border-accent/15 pt-4">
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
                                    style={{ background: project.accent }}
                                  />
                                  <span className="min-w-0 break-words">
                                    {feature}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                        <div className="mt-5">
                          <span className="font-mono text-[0.62rem] tracking-[0.14em] text-text-light-muted">
                            TECHNOLOGY STACK / DOMAIN
                          </span>
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {project.tags.map((tag) => (
                              <span
                                key={tag}
                                className="max-w-full break-words rounded-full border border-accent/15 bg-bg-dark px-2.5 py-1 font-mono text-[0.64rem] text-text-light-muted"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-y-0 left-0 w-[3px] transition-opacity motion-reduce:transition-none ${isActive ? "opacity-100" : "opacity-0"}`}
                    style={{ background: project.accent }}
                  />
                </article>
              );
            })}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3">
              <span
                aria-live={autoplay ? "off" : "polite"}
                aria-atomic="true"
                className="shrink-0 font-mono text-[0.68rem] tracking-[0.14em] text-text-light-muted"
              >
                {String(active + 1).padStart(2, "0")} /{" "}
                {String(totalProjects).padStart(2, "0")}
              </span>
              <div
                aria-hidden="true"
                className="hidden h-px w-16 bg-accent/20 sm:block"
              />
              <span className="hidden truncate font-mono text-[0.68rem] tracking-wide text-text-light-muted sm:inline">
                {allProjects[active].subtitle}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="mr-2 hidden gap-1.5 sm:flex">
                {allProjects.map((project, index) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => selectProject(index)}
                    aria-label={`View ${project.title}`}
                    aria-pressed={index === active}
                    className="flex h-11 items-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <span
                      aria-hidden="true"
                      className={`h-1 rounded-full transition-[width,background-color] motion-reduce:transition-none ${index === active ? "w-8 bg-accent" : "w-5 bg-text-light/20 hover:bg-text-light/40"}`}
                    />
                  </button>
                ))}
              </div>
              {totalProjects > 1 && !reducedMotion && (
                <button
                  type="button"
                  onClick={() => setAutoplay((value) => !value)}
                  aria-label={
                    autoplay
                      ? "Pause automatic project switching"
                      : "Resume automatic project switching"
                  }
                  className={`${controlClass} font-mono text-xs`}
                >
                  <span aria-hidden="true">{autoplay ? "Ⅱ" : "▶"}</span>
                </button>
              )}
              <button
                type="button"
                onClick={() =>
                  selectProject((active - 1 + totalProjects) % totalProjects)
                }
                aria-label="Previous project"
                className={controlClass}
              >
                ‹
              </button>
              <button
                type="button"
                onClick={() => selectProject((active + 1) % totalProjects)}
                aria-label="Next project"
                className={`${controlClass} !bg-accent !text-accent-ink hover:!bg-accent-hover`}
              >
                ›
              </button>
            </div>
          </div>
          <div
            role="progressbar"
            aria-label="Project position"
            aria-valuenow={active + 1}
            aria-valuemin={1}
            aria-valuemax={totalProjects}
            className="mt-2 h-1 w-full overflow-hidden rounded-full bg-text-light/10"
          >
            <div
              className="h-full bg-accent transition-[width] duration-500 ease-out motion-reduce:transition-none"
              style={{ width: `${((active + 1) / totalProjects) * 100}%` }}
            />
          </div>
          <p className="mt-4 text-center font-mono text-[0.62rem] tracking-[0.12em] text-text-light-muted">
            {reducedMotion
              ? "SELECT A PROJECT TO EXPLORE"
              : autoplay
                ? "AUTO ROTATION ENABLED · PAUSE OR SELECT A PROJECT"
                : "AUTO ROTATION PAUSED · SELECT A PROJECT OR PRESS PLAY"}
          </p>
        </div>
        <div className="mt-8 flex justify-center">
          <Link
            to="/archive#projects"
            className="inline-flex min-h-[44px] items-center gap-3 rounded-full border border-accent/40 px-7 py-3 font-mono text-[0.75rem] font-bold tracking-[0.12em] text-accent transition-colors hover:bg-accent hover:text-accent-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent motion-reduce:transition-none"
          >
            VIEW ALL PROJECTS <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
