import { useEffect, useRef, useState } from "react";
import type { PointerEvent } from "react";

import { gsap, isReducedMotion } from "@/lib/gsap";
import { portfolio } from "@/data/portfolio";
import { useAppReady } from "@/context/LenisContext";

import {
  FaGraduationCap,
  FaSchool,
  FaBookOpen,
  FaMapMarkerAlt,
} from "react-icons/fa";

// Animated academic score
function CountTo({
  to,
  duration = 1.1,
  decimals = 2,
  suffix = "",
}: {
  to: number;
  duration?: number;
  decimals?: number;
  suffix?: string;
}) {
  const [value, setValue] = useState(0);

  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (isReducedMotion()) {
      setValue(to);
      return;
    }

    const counter = { n: 0 };

    const ctx = gsap.context(() => {
      gsap.to(counter, {
        n: to,
        duration,
        ease: "power3.out",

        scrollTrigger: {
          trigger: ref.current,
          start: "top 88%",
          once: true,
        },

        onUpdate: () => {
          setValue(counter.n);
        },

        onComplete: () => {
          setValue(to);
        },
      });
    }, ref);

    return () => ctx.revert();
  }, [to, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {value.toFixed(decimals)}
      {suffix}
    </span>
  );
}

// Academic milestone type
type Milestone = {
  title: string;
  period: string;
  description: string;
  current?: boolean;
  upcoming?: boolean;
  grade?: string;
  badge?: string;
};

export function EducationEditorial() {
  const sectionRef = useRef<HTMLElement>(null);
  const reelRef = useRef<HTMLDivElement>(null);

  const ready = useAppReady();

  const { college, school } = portfolio.education;

  const milestones: Milestone[] = college.milestones;

  const totalMilestones = milestones.length;

  const currentMilestone = milestones.find((milestone) => milestone.current);

  const [active, setActive] = useState(0);

  const cgpa = Number(college.cgpa);

  const drag = useRef({
    down: false,
    start: 0,
    left: 0,
  });

  // Education marquee content
  const marqueeItems = [
    `${college.short.toUpperCase()} · ${college.period}`,
    `${college.degree.toUpperCase()}`,
    `CGPA ${college.cgpa} / 10`,
    `${school.short.toUpperCase()}`,
    "COMPUTER SCIENCE · APPLIED AI · SOFTWARE ENGINEERING",
  ];

  // College timeline navigation
  const scrollToMilestone = (index: number) => {
    const reel = reelRef.current;

    if (!reel || !totalMilestones) return;

    const normalizedIndex = (index + totalMilestones) % totalMilestones;

    const card = reel.querySelector<HTMLElement>(
      `[data-milestone="${normalizedIndex}"]`,
    );

    if (!card) return;

    const reelRect = reel.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();

    reel.scrollTo({
      left: reel.scrollLeft + cardRect.left - reelRect.left,

      behavior: isReducedMotion() ? "auto" : "smooth",
    });

    setActive(normalizedIndex);
  };

  // Update timeline indicator while scrolling
  const handleReelScroll = () => {
    const reel = reelRef.current;

    if (!reel) return;

    const cards = reel.querySelectorAll<HTMLElement>("[data-milestone]");

    const reelRect = reel.getBoundingClientRect();

    let closestIndex = 0;
    let closestDistance = Infinity;

    cards.forEach((card, index) => {
      const distance = Math.abs(
        card.getBoundingClientRect().left - reelRect.left,
      );

      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    // Ensure the final card is selectable
    // when the reel reaches its right edge.
    if (
      reel.scrollWidth > reel.clientWidth &&
      reel.scrollLeft + reel.clientWidth >= reel.scrollWidth - 4
    ) {
      closestIndex = totalMilestones - 1;
    }

    setActive(closestIndex);
  };

  // Desktop timeline dragging
  const onDown = (event: PointerEvent<HTMLDivElement>) => {
    const reel = reelRef.current;

    if (!reel || event.pointerType !== "mouse" || event.button !== 0) {
      return;
    }

    drag.current.down = true;
    drag.current.start = event.clientX;
    drag.current.left = reel.scrollLeft;

    reel.setPointerCapture(event.pointerId);
    reel.style.scrollSnapType = "none";
    reel.style.scrollBehavior = "auto";
  };

  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    const reel = reelRef.current;

    if (!reel || !drag.current.down) {
      return;
    }

    const distance = event.clientX - drag.current.start;

    reel.scrollLeft = drag.current.left - distance;
  };

  const onUp = (event: PointerEvent<HTMLDivElement>) => {
    const reel = reelRef.current;

    if (!reel || !drag.current.down) return;

    drag.current.down = false;

    reel.style.scrollSnapType = "";
    reel.style.scrollBehavior = "";

    if (reel.hasPointerCapture(event.pointerId)) {
      reel.releasePointerCapture(event.pointerId);
    }
  };

  // Section entrance animations
  useEffect(() => {
    const root = sectionRef.current;

    if (!root || !ready || isReducedMotion()) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from("[data-edu-hero] > *", {
        y: 14,
        autoAlpha: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: "power3.out",

        scrollTrigger: {
          trigger: root,
          start: "top 82%",
        },
      });

      gsap.from("[data-edu-card]", {
        y: 22,
        autoAlpha: 0,
        duration: 0.7,
        stagger: 0.16,
        ease: "power3.out",

        scrollTrigger: {
          trigger: root,
          start: "top 75%",
        },
      });

      gsap.to("[data-parallax]", {
        yPercent: -8,
        ease: "none",

        scrollTrigger: {
          trigger: root,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.6,
        },
      });
    }, root);

    return () => ctx.revert();
  }, [ready]);

  return (
    <section
      ref={sectionRef}
      id="education"
      className="relative overflow-hidden bg-bg-dark text-text-light border-t border-[rgb(var(--accent-rgb)/0.14)]"
    >
      {/* Background texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Ambient lighting */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle_at_center,rgb(var(--accent-rgb)/0.07),transparent_70%)]" />

      <div className="pointer-events-none absolute -bottom-32 -left-32 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle_at_center,rgb(var(--plum-rgb)/0.09),transparent_70%)]" />

      <div className="relative mx-auto max-w-[1400px] px-[4vw] py-[56px] sm:py-[72px]">
        {/* Education heading */}
        <div
          data-edu-hero
          className="flex flex-wrap items-end justify-between gap-4 border-b border-[rgb(var(--accent-rgb)/0.14)] pb-6 mb-8"
        >
          <div>
            <span className="font-mono text-[0.70rem] font-bold tracking-[0.18em] text-accent">
              04 / EDUCATION
            </span>

            <h2 className="mt-2 font-serif text-[clamp(2.2rem,5vw,3.4rem)] font-extrabold leading-none tracking-tight text-text-light">
              Academic <span className="text-accent">Journey.</span>
            </h2>

            <p className="mt-3 max-w-[46rem] text-[0.90rem] leading-relaxed text-text-light-muted/[0.7]">
              From foundational education to computer science, applied
              artificial intelligence and full-stack software engineering.
            </p>
          </div>

          <span className="inline-flex items-center gap-2 rounded-full border border-[rgb(var(--accent-rgb)/0.18)] bg-text-light/[0.05] px-3.5 py-1.5 font-mono text-[0.70rem] tracking-wide text-text-light-muted">
            KANPUR · {college.period}
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          </span>
        </div>

        {/* Academic marquee */}
        <div
          aria-hidden="true"
          className="relative mb-8 overflow-hidden rounded-full border border-[rgb(var(--accent-rgb)/0.16)] bg-text-light/[0.06]"
        >
          <div className="flex w-max whitespace-nowrap py-2.5 animate-[educationMarquee_24s_linear_infinite] motion-reduce:animate-none hover:[animation-play-state:paused]">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 items-center">
                {marqueeItems.map((item, index) => (
                  <span
                    key={`${copy}-${index}`}
                    className={`mx-5 font-mono text-[0.70rem] tracking-[0.14em] ${
                      index % 2 === 0 ? "text-accent" : "text-text-light-muted"
                    }`}
                  >
                    {item} ·
                  </span>
                ))}
              </div>
            ))}
          </div>

          <style>
            {`
              @keyframes educationMarquee {
                from {
                  transform: translateX(0);
                }
                to {
                  transform: translateX(-50%);
                }
              }
            `}
          </style>
        </div>

        <div className="flex flex-col gap-7">
          {/* COLLEGE EDUCATION */}
          <div
            data-edu-card
            className="relative overflow-hidden rounded-[24px] border border-[rgb(var(--accent-rgb)/0.14)] bg-bg-card text-text-dark shadow-[0_16px_40px_rgba(0,0,0,0.22)]"
          >
            {/* Decorative year */}
            <span
              data-parallax
              aria-hidden="true"
              className="pointer-events-none absolute -top-6 right-6 hidden select-none font-serif text-[7.5rem] font-extrabold leading-none tracking-tight text-text-dark/[0.04] lg:block"
            >
              {college.period.replace(/\s/g, "")}
            </span>

            {/* Gold accent */}
            <div className="h-[3px] w-full bg-gradient-to-r from-bg-dark via-accent to-transparent" />

            <div className="grid lg:grid-cols-[0.95fr_1.05fr]">
              {/* Left — College information */}
              <div className="relative min-w-0 p-5 sm:p-7 lg:p-8 lg:border-r border-b lg:border-b-0 border-[rgb(var(--text-dark-rgb)/0.08)] bg-bg-light">
                <div className="flex items-center gap-2">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-bg-dark text-accent">
                    <FaGraduationCap size={17} />
                  </span>

                  <span className="font-mono text-[0.66rem] tracking-[0.16em] text-text-dark">
                    HIGHER EDUCATION
                  </span>

                  <span className="ml-auto hidden sm:inline-flex rounded-full border border-[rgb(var(--text-dark-rgb)/0.10)] bg-bg-card px-2.5 py-1 font-mono text-[0.62rem] text-text-dark">
                    {college.period}
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-[1.65rem] sm:text-[1.9rem] font-extrabold leading-tight tracking-tight text-text-dark">
                  {college.fullName}
                </h3>

                <p className="mt-2 font-mono text-[0.76rem] leading-relaxed text-accent-burgundy">
                  {college.degree}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-2 text-[0.72rem] text-text-muted">
                  <FaMapMarkerAlt />

                  <span>{college.location}</span>

                  <span>·</span>

                  <span>{college.period}</span>
                </div>

                {/* CGPA and academic focus */}
                <div className="mt-6 grid grid-cols-1 min-[400px]:grid-cols-[120px_1fr] gap-3">
                  {/* Accurate CGPA counter */}
                  <div className="flex flex-col items-center justify-center rounded-2xl bg-bg-dark px-4 py-5 text-text-light shadow-[0_8px_20px_rgb(0_0_0/0.18)]">
                    <span className="font-mono text-[0.60rem] tracking-[0.14em] text-accent">
                      CGPA
                    </span>

                    <span className="mt-2 font-serif text-[2.45rem] font-extrabold leading-none">
                      {college.cgpa.trim() !== "" && Number.isFinite(cgpa) ? (
                        <CountTo to={cgpa} decimals={2} />
                      ) : (
                        "—"
                      )}
                    </span>

                    <span className="mt-2 font-mono text-[0.62rem] text-text-light/[0.5]">
                      OUT OF 10
                    </span>
                  </div>

                  {/* Current academic focus */}
                  <div className="rounded-2xl border border-[rgb(var(--text-dark-rgb)/0.08)] bg-bg-card p-4 flex flex-col justify-center">
                    {currentMilestone && (
                      <span className="inline-flex w-fit rounded-full bg-panel-light border border-accent/[0.25] px-2.5 py-1 font-mono text-[0.66rem] text-text-dark">
                        {currentMilestone.title}
                        {" · "}
                        CURRENT
                      </span>
                    )}

                    <p className="mt-2 text-[0.82rem] leading-relaxed text-text-muted">
                      {currentMilestone?.description ?? college.detail}
                    </p>

                    <span className="mt-2 font-mono text-[0.62rem] tracking-wide text-accent-burgundy">
                      {college.short}
                    </span>
                  </div>
                </div>

                {/* Academic domains */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {["Computer Science", "AI / ML", "Full-Stack", "DSA"].map(
                    (domain) => (
                      <span
                        key={domain}
                        className="rounded-full border border-[rgb(var(--text-dark-rgb)/0.08)] bg-bg-card px-3 py-1.5 font-mono text-[0.65rem] text-text-dark"
                      >
                        {domain}
                      </span>
                    ),
                  )}
                </div>
              </div>

              {/* Right — Engineering timeline */}
              <div className="relative min-w-0 p-5 sm:p-7 lg:p-8 overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="font-mono text-[0.66rem] tracking-[0.14em] text-accent-burgundy">
                      ENGINEERING TIMELINE
                    </span>

                    <h4 className="mt-1 font-serif text-[1.15rem] font-extrabold text-text-dark">
                      The four-year journey.
                    </h4>
                  </div>

                  {/* Timeline controls */}
                  {totalMilestones > 1 && (
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => scrollToMilestone(active - 1)}
                        aria-label="Previous academic milestone"
                        className="grid h-9 w-9 place-items-center rounded-full border border-text-dark/[0.15] bg-bg-card text-text-dark hover:border-accent transition-colors"
                      >
                        ‹
                      </button>

                      <button
                        type="button"
                        onClick={() => scrollToMilestone(active + 1)}
                        aria-label="Next academic milestone"
                        className="grid h-9 w-9 place-items-center rounded-full bg-primary-button text-primary-button-ink hover:bg-primary-hover transition-colors"
                      >
                        ›
                      </button>
                    </div>
                  )}
                </div>

                {/* Timeline reel */}
                <div
                  ref={reelRef}
                  onPointerDown={onDown}
                  onPointerMove={onMove}
                  onPointerUp={onUp}
                  onPointerCancel={onUp}
                  onLostPointerCapture={onUp}
                  onScroll={handleReelScroll}
                  tabIndex={0}
                  aria-label="Academic milestone timeline"
                  className="mt-5 flex gap-3 overflow-x-auto scroll-smooth motion-reduce:scroll-auto snap-x snap-mandatory pb-3 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden cursor-grab active:cursor-grabbing select-none"
                >
                  {milestones.map((milestone, index) => (
                    <article
                      key={`${milestone.title}-${index}`}
                      data-milestone={index}
                      className={`snap-start shrink-0 w-[min(260px,100%)] sm:w-[280px] min-h-[185px] rounded-2xl border p-4 sm:p-5 flex flex-col gap-3 ${
                        milestone.current
                          ? "bg-bg-dark text-text-light border-accent/[0.3]"
                          : milestone.upcoming
                            ? "bg-bg-card border-dashed border-[rgb(var(--text-dark-rgb)/0.20)]"
                            : "bg-bg-light border-[rgb(var(--text-dark-rgb)/0.08)]"
                      }`}
                    >
                      {/* Milestone period */}
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`h-2 w-2 rounded-full ${
                            milestone.current
                              ? "bg-accent"
                              : "bg-text-dark/[0.2]"
                          }`}
                        />

                        <span
                          className={`font-mono text-[0.64rem] tracking-wide ${
                            milestone.current
                              ? "text-accent"
                              : "text-accent-burgundy"
                          }`}
                        >
                          {milestone.period}
                        </span>

                        {milestone.current && (
                          <span className="ml-auto rounded-full bg-accent px-2 py-0.5 font-mono text-[0.60rem] font-bold text-accent-ink">
                            NOW
                          </span>
                        )}

                        {milestone.upcoming && (
                          <span className="ml-auto rounded-full border border-text-dark/[0.1] px-2 py-0.5 font-mono text-[0.60rem] text-text-muted">
                            UPCOMING
                          </span>
                        )}
                      </div>

                      {/* Milestone title */}
                      <h5
                        className={`font-serif text-[1.15rem] font-extrabold leading-tight ${
                          milestone.current ? "text-text-light" : "text-text-dark"
                        }`}
                      >
                        {milestone.title}
                      </h5>

                      {/* Optional verified achievements */}
                      {(milestone.grade || milestone.badge) && (
                        <div className="flex flex-wrap gap-1.5">
                          {milestone.grade && (
                            <span className="rounded-full bg-accent px-2.5 py-1 font-mono text-[0.65rem] font-bold text-accent-ink">
                              {milestone.grade}
                            </span>
                          )}

                          {milestone.badge && (
                            <span className="rounded-full bg-panel-light px-2.5 py-1 font-mono text-[0.65rem] text-text-dark">
                              {milestone.badge}
                            </span>
                          )}
                        </div>
                      )}

                      {/* Milestone description */}
                      <p
                        className={`text-[0.82rem] leading-relaxed ${
                          milestone.current ? "text-text-light/[0.75]" : "text-text-muted"
                        }`}
                      >
                        {milestone.description}
                      </p>

                      {/* Milestone position */}
                      <span
                        className={`mt-auto font-mono text-[0.62rem] tracking-wide ${
                          milestone.current ? "text-text-light/[0.45]" : "text-text-muted"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                        {" / "}
                        {String(totalMilestones).padStart(2, "0")}
                      </span>
                    </article>
                  ))}
                </div>

                {/* Timeline pagination */}
                {totalMilestones > 0 && (
                  <div className="mt-3 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-1.5">
                      {milestones.map((milestone, index) => (
                        <button
                          type="button"
                          key={milestone.title}
                          onClick={() => scrollToMilestone(index)}
                          aria-label={`View ${milestone.title}`}
                          aria-pressed={active === index}
                          className="flex h-8 items-center"
                        >
                          <span
                            className={`h-1.5 rounded-full transition-all motion-reduce:transition-none ${
                              active === index
                                ? "w-7 bg-accent"
                                : "w-3 bg-bg-dark/[0.15] hover:bg-accent/[0.5]"
                            }`}
                          />
                        </button>
                      ))}
                    </div>

                    <span className="font-mono text-[0.64rem] text-text-muted">
                      {String(active + 1).padStart(2, "0")}
                      {" / "}
                      {String(totalMilestones).padStart(2, "0")}
                    </span>
                  </div>
                )}

                <p className="mt-2 font-mono text-[0.64rem] tracking-wide text-text-muted">
                  Drag, swipe or use the arrows to explore the timeline.
                </p>
              </div>
            </div>
          </div>

          {/* SCHOOL EDUCATION */}
          <div
            data-edu-card
            className="relative overflow-hidden rounded-[24px] border border-[rgb(var(--accent-rgb)/0.14)] bg-bg-card text-text-dark shadow-[0_16px_40px_rgba(0,0,0,0.22)]"
          >
            {/* Accent line */}
            <div className="h-[3px] w-full bg-gradient-to-r from-accent via-accent-burgundy to-transparent" />

            <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
              {/* School information */}
              <div className="min-w-0 p-5 sm:p-7 lg:p-8">
                <div className="flex items-center gap-2">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-bg-dark text-text-light">
                    <FaSchool size={16} />
                  </span>

                  <span className="font-mono text-[0.66rem] tracking-[0.16em] text-accent-burgundy">
                    SCHOOL EDUCATION
                  </span>

                  {school.period && (
                    <span className="ml-auto hidden sm:inline-flex rounded-full bg-bg-dark px-2.5 py-1 font-mono text-[0.62rem] text-text-light">
                      {school.period}
                    </span>
                  )}
                </div>

                <h3 className="mt-4 font-serif text-[1.7rem] sm:text-[2rem] font-extrabold leading-tight tracking-tight text-text-dark">
                  {school.name}
                </h3>

                <div className="mt-2 flex items-center gap-2 font-mono text-[0.72rem] text-text-muted">
                  <FaMapMarkerAlt />

                  {school.location}
                </div>

                {/* Animated school academic scores */}
                <div className="mt-6 grid grid-cols-2 gap-3">
                  {school.milestones
                    .filter((milestone) => milestone.grade)
                    .map((milestone) => (
                      <div
                        key={milestone.title}
                        className="group relative overflow-hidden rounded-2xl border border-text-dark/[0.1] bg-bg-card p-4 sm:p-5 hover:border-accent/[0.6] transition-colors"
                      >
                        <span className="font-mono text-[0.65rem] tracking-[0.12em] text-accent-burgundy">
                          {milestone.title.toUpperCase()}
                        </span>

                        <div className="mt-3 flex items-baseline gap-1 font-serif text-[clamp(1.8rem,4vw,2.8rem)] font-extrabold leading-none text-text-dark">
                          <CountTo
                            to={parseFloat(milestone.grade)}
                            decimals={1}
                            suffix="%"
                          />
                        </div>

                        <span className="mt-2 block font-mono text-[0.65rem] text-text-muted">
                          CBSE · OUT OF 100
                        </span>

                        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-panel-light">
                          <div
                            className="h-full rounded-full bg-accent"
                            style={{
                              width: `${Math.min(100, Math.max(0, parseFloat(milestone.grade) || 0))}%`,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                </div>

                {/* Verified school details */}
                <div className="mt-5 space-y-3">
                  {school.details.map((detail) => (
                    <p
                      key={detail}
                      className="flex items-start gap-2 text-[0.86rem] leading-relaxed text-text-muted"
                    >
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />

                      {detail}
                    </p>
                  ))}
                </div>
              </div>

              {/* School foundations panel */}
              <div className="relative min-w-0 border-t lg:border-t-0 lg:border-l border-text-dark/[0.1] bg-bg-dark-card text-text-light p-5 sm:p-7 lg:p-8">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgb(var(--accent-rgb)/0.12),transparent_70%)]" />

                <div className="relative flex items-center gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-accent/[0.35] bg-bg-dark text-accent">
                    <FaBookOpen size={17} />
                  </span>

                  <div>
                    <span className="font-mono text-[0.65rem] tracking-[0.14em] text-accent">
                      ACADEMIC FOUNDATIONS
                    </span>

                    <h4 className="mt-1 font-serif text-[1.15rem] font-extrabold">
                      Where the journey began.
                    </h4>
                  </div>
                </div>

                {/* School milestones */}
                <div className="relative mt-5 space-y-3">
                  {school.milestones.map((milestone: Milestone, index) => (
                    <div
                      key={`${milestone.title}-${index}`}
                      className="rounded-xl border border-text-light/[0.1] bg-text-light/[0.04] p-4"
                    >
                      <h5 className="font-serif text-[0.98rem] font-extrabold text-text-light-muted">
                        {milestone.title}
                      </h5>

                      {milestone.period && (
                        <span className="block mt-1 font-mono text-[0.65rem] text-accent">
                          {milestone.period}
                        </span>
                      )}

                      <p className="mt-2 text-[0.82rem] leading-relaxed text-text-light-muted/[0.75]">
                        {milestone.description}
                      </p>

                      {(milestone.grade || milestone.badge) && (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {milestone.grade && (
                            <span className="rounded-full bg-accent px-3 py-1 font-mono text-[0.65rem] font-bold text-accent-ink">
                              {milestone.grade}
                            </span>
                          )}

                          {milestone.badge && (
                            <span className="rounded-full border border-text-light/[0.15] px-3 py-1 font-mono text-[0.65rem] text-text-light-muted">
                              {milestone.badge}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Academic interests */}
                <div className="relative mt-4 flex flex-wrap gap-2">
                  {["Science", "Mathematics", "Technology"].map((interest) => (
                    <span
                      key={interest}
                      className="rounded-full border border-accent/[0.2] bg-bg-dark px-3 py-1.5 font-mono text-[0.65rem] text-text-light-muted/[0.8]"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section footer */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <span className="h-px flex-1 bg-accent/[0.2]" />

          <span className="font-mono text-[0.62rem] tracking-[0.16em] text-center text-text-light-muted/[0.9]">
            LEARN · BUILD · EVOLVE
          </span>

          <span className="h-px flex-1 bg-accent/[0.2]" />
        </div>
      </div>
    </section>
  );
}
