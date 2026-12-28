import { useEffect, useRef, useState } from "react";

import { gsap, isReducedMotion } from "@/lib/gsap";
import { portfolio } from "@/data/portfolio";
import { useAppReady, useScrollRefresh } from "@/context/LenisContext";

import {
  FaTrophy,
  FaCode,
  FaChartLine,
  FaStar,
  FaAward,
  FaUsers,
  FaAmazon,
} from "react-icons/fa";

import {
  HiOutlineCalendarDays,
  HiOutlineMapPin,
  HiOutlinePresentationChartBar,
  HiOutlineArrowUpRight,
  HiOutlineChevronDown,
  HiOutlineAcademicCap,
} from "react-icons/hi2";

// =============================================
// TYPES
// =============================================

type Hackathon = (typeof portfolio.hackathons)[number];

type CodingAchievement = (typeof portfolio.codingAchievements)[number];

type EventFilter = "All" | "Finalists" | "Participation";

// =============================================
// CONFIGURATION
// =============================================

const filters: EventFilter[] = ["All", "Finalists", "Participation"];

const codingIcons = {
  code: FaCode,
  chart: FaChartLine,
  trophy: FaTrophy,
  star: FaStar,
};

const focusClass =
  "focus-visible:outline-none " +
  "focus-visible:ring-2 " +
  "focus-visible:ring-accent";

const isFinalist = (event: Hackathon) =>
  event.role.toLowerCase() === "finalist";

const getInitials = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

const totalEvents = portfolio.hackathons.length;

const totalFinalists = portfolio.hackathons.filter(isFinalist).length;

const eventYears = Array.from(
  new Set(portfolio.hackathons.map((event) => event.date).filter(Boolean)),
).sort((a, b) => b.localeCompare(a));

// =============================================
// EVENT PHOTOGRAPH
// =============================================

function EventPhoto({ src, name }: { src: string; name: string }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) return null;

  return (
    <div
      className="
        mt-5 overflow-hidden
        rounded-xl border border-accent/20
      "
    >
      <img
        src={src}
        alt={`${name} event photograph`}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className="
          aspect-video w-full
          object-cover object-center
        "
      />
    </div>
  );
}

// =============================================
// EXPANDABLE EVENT DETAILS
// =============================================

function EventDetails({ event }: { event: Hackathon }) {
  const [expanded, setExpanded] = useState(false);
  useScrollRefresh([expanded]);
  const hasDetails = Boolean(
    event.project ||
    event.problemStatement ||
    event.contribution ||
    event.venue ||
    event.org ||
    event.institution ||
    event.certificate ||
    event.projectUrl ||
    event.tags.length,
  );

  if (!hasDetails) return null;

  return (
    <div className="mt-5 border-t border-accent/15 pt-4">
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={`event-details-${event.id}`}
        onClick={() => setExpanded((previous) => !previous)}
        className={`
          flex w-full items-center
          justify-between gap-3
          rounded-lg

          font-mono text-[0.68rem]
          font-bold tracking-wider

          text-accent-text
          hover:text-accent-burgundy

          transition-colors

          ${focusClass}
        `}
      >
        <span>{expanded ? "HIDE DETAILS" : "EXPLORE DETAILS"}</span>

        <HiOutlineChevronDown
          size={17}
          aria-hidden="true"
          className={`
            transition-transform duration-300
            motion-reduce:transition-none

            ${expanded ? "rotate-180" : ""}
          `}
        />
      </button>

      <div
        id={`event-details-${event.id}`}
        hidden={!expanded}
        className={expanded ? "mt-4 grid gap-4" : "hidden"}
      >
        {/* Organizer */}

        {event.org && (
          <div>
            <p className="font-mono text-[0.62rem] tracking-wider text-text-muted">
              EVENT / ORGANIZATION
            </p>

            <p className="mt-1 text-sm font-semibold text-text-dark">
              {event.org}
            </p>
          </div>
        )}

        {/* Venue */}

        {event.venue && (
          <div className="flex items-center gap-2 text-sm text-text-muted">
            <HiOutlineMapPin
              size={17}
              className="shrink-0 text-accent-text"
              aria-hidden="true"
            />

            {event.venue}
          </div>
        )}

        {/* Institution */}

        {event.institution && (
          <div className="flex items-start gap-2 text-sm text-text-muted">
            <HiOutlineAcademicCap
              size={19}
              className="shrink-0 text-accent-text"
              aria-hidden="true"
            />

            {event.institution}
          </div>
        )}

        {/* Project */}

        {event.project && (
          <div className="rounded-xl border border-accent/15 bg-panel-light p-4">
            <p className="font-mono text-[0.62rem] tracking-wider text-accent-text">
              PROJECT SHOWCASED
            </p>

            <p className="mt-2 font-serif text-lg font-bold text-text-dark">
              {event.project}
            </p>
          </div>
        )}

        {/* Problem statement */}

        {event.problemStatement && (
          <div>
            <p className="font-mono text-[0.62rem] tracking-wider text-accent-text">
              PROBLEM STATEMENT
            </p>

            <p className="mt-2 text-sm leading-relaxed text-text-muted">
              {event.problemStatement}
            </p>
          </div>
        )}

        {/* Individual contribution */}

        {event.contribution && (
          <div>
            <p className="font-mono text-[0.62rem] tracking-wider text-accent-text">
              MY CONTRIBUTION
            </p>

            <p className="mt-2 text-sm leading-relaxed text-text-muted">
              {event.contribution}
            </p>
          </div>
        )}

        {/* Technical tags */}

        <div className="flex flex-wrap gap-2">
          {event.tags.map((tag) => (
            <span
              key={tag}
              className="
                rounded-full
                border border-accent/20
                bg-bg-card

                px-3 py-1

                font-mono text-[0.62rem]
                text-text-muted
              "
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Evidence and project links */}

        {(event.certificate || event.projectUrl) && (
          <div className="flex flex-wrap gap-2">
            {event.certificate && (
              <a
                href={event.certificate}
                target="_blank"
                rel="noopener noreferrer"
                className={`
                  inline-flex items-center gap-2
                  rounded-full
                  border border-accent/30

                  px-4 py-2

                  text-xs font-semibold
                  text-text-dark

                  hover:bg-accent/10

                  ${focusClass}
                `}
              >
                View Certificate
                <HiOutlineArrowUpRight size={13} aria-hidden="true" />
              </a>
            )}

            {event.projectUrl && (
              <a
                href={event.projectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`
                  inline-flex items-center gap-2
                  rounded-full

                  bg-primary-button
                  text-primary-button-ink

                  px-4 py-2
                  text-xs font-semibold

                  hover:bg-primary-hover

                  ${focusClass}
                `}
              >
                View Project
                <HiOutlineArrowUpRight size={13} aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// =============================================
// STANDARD EVENT CARD
// =============================================

function CompetitionCard({ event }: { event: Hackathon }) {
  const finalist = isFinalist(event);

  const Icon = finalist
    ? FaTrophy
    : event.category.toLowerCase().includes("exhibition")
      ? HiOutlinePresentationChartBar
      : FaAward;

  return (
    <article
      className="
        hack-card group relative

        flex min-w-0 flex-col

        rounded-[24px]
        border border-accent/20
        bg-bg-card

        p-5 sm:p-7

        transition-[border-color,box-shadow]

        hover:border-accent/60
        hover:shadow-[0_10px_35px_rgba(0,0,0,0.07)]
      "
    >
      {/* Card header */}

      <div className="flex items-start justify-between gap-3">
        <div
          className="
            grid h-12 w-12
            shrink-0 place-items-center

            rounded-2xl
            bg-bg-dark text-accent
          "
        >
          <Icon size={22} aria-hidden="true" />
        </div>

        <span
          className={`
            inline-flex items-center gap-1.5
            rounded-full

            px-3 py-1.5

            font-mono text-[0.62rem]
            font-bold tracking-wide

            ${
              finalist
                ? "bg-accent text-accent-ink"
                : "border border-accent/25 bg-panel-light text-accent-text"
            }
          `}
        >
          {finalist && <FaAward size={11} aria-hidden="true" />}

          {event.badge}
        </span>
      </div>

      {/* Event category */}

      <p
        className="
          mt-5 font-mono
          text-[0.63rem]
          font-bold tracking-[0.12em]
          text-accent-text
        "
      >
        {event.category.toUpperCase()}
      </p>

      {/* Event name */}

      <h3
        className="
          mt-2 font-serif
          text-[clamp(1.45rem,2.8vw,2rem)]
          font-extrabold
          leading-tight tracking-tight
          text-text-dark
        "
      >
        {event.name}
      </h3>

      {/* Event year */}

      <div
        className="
          mt-3 flex items-center gap-2

          font-mono text-[0.68rem]
          text-text-muted
        "
      >
        <HiOutlineCalendarDays
          size={16}
          className="text-accent-text"
          aria-hidden="true"
        />

        {event.date}

        <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent" />

        {event.role}
      </div>

      {/* Description */}

      <p
        className="
          mt-4 text-[0.88rem]
          leading-relaxed
          text-text-muted
        "
      >
        {event.desc}
      </p>

      {/* Only render real event photographs */}

      {event.image && (
        <EventPhoto key={event.image} src={event.image} name={event.name} />
      )}

      {/* Expandable details */}

      <div className="mt-auto">
        <EventDetails event={event} />
      </div>
    </article>
  );
}

// =============================================
// AMAZON / NUMERICAL COMPETITION RESULTS
// =============================================

function CompetitionResultsCard({ event }: { event: Hackathon }) {
  const result = event.result;

  if (!result) {
    return <CompetitionCard event={event} />;
  }

  const isAmazon = event.name.toLowerCase().includes("amazon");

  const BrandIcon = isAmazon ? FaAmazon : FaChartLine;

  const metrics = [
    {
      label: "OVERALL RANK",
      value: `#${result.rank}`,
      icon: FaTrophy,
    },
    {
      label: "OVERALL SCORE",
      value: result.score,
      icon: FaChartLine,
    },
    {
      label: "TEAM MEMBERS",
      value: String(result.teamSize).padStart(2, "0"),
      icon: FaUsers,
    },
  ];

  return (
    <article
      className="
        hack-card relative isolate
        overflow-hidden

        rounded-[26px]
        border border-accent/30

        bg-bg-dark
        text-text-light

        p-5 sm:p-8 lg:p-10

        md:col-span-2
      "
    >
      {/* Decorative network pattern */}

      <svg
        aria-hidden="true"
        viewBox="0 0 500 400"
        className="
          pointer-events-none absolute
          right-0 top-0

          h-full w-full max-w-[500px]

          text-accent opacity-[0.10]
        "
      >
        <g stroke="currentColor" strokeWidth="1" fill="none">
          <path
            d="
            M20 60L100 110L220 50L340 130L470 40
            M100 110L160 230L340 130L410 260
            M160 230L80 340L280 360L410 260
            M220 50L160 230L280 360L340 130
            M470 40L410 260L490 380
          "
          />
        </g>

        {[
          [20, 60],
          [100, 110],
          [220, 50],
          [340, 130],
          [470, 40],
          [160, 230],
          [80, 340],
          [280, 360],
          [410, 260],
          [490, 380],
        ].map(([x, y], index) => (
          <circle key={index} cx={x} cy={y} r="4" fill="currentColor" />
        ))}
      </svg>

      {/* Accent lighting */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at top right, rgb(var(--accent-rgb) / 0.12), transparent 65%)",
        }}
      />

      <div className="relative z-10">
        {/* Heading */}

        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div
              className="
                grid h-14 w-14 shrink-0
                place-items-center

                rounded-2xl
                border border-accent/25
                bg-accent/10 text-accent
              "
            >
              <BrandIcon size={29} aria-hidden="true" />
            </div>

            <div>
              <p
                className="
                  font-mono text-[0.62rem]
                  tracking-[0.14em]
                  text-accent
                "
              >
                FEATURED COMPETITION
              </p>

              <h3
                className="
                  mt-1 font-serif
                  text-[clamp(1.65rem,3.8vw,2.8rem)]
                  font-extrabold
                  leading-tight text-text-light
                "
              >
                {event.name}
              </h3>
            </div>
          </div>

          <span
            className="
              rounded-full
              border border-accent/30
              bg-accent/10

              px-3 py-1.5

              font-mono text-[0.65rem]
              font-bold text-accent
            "
          >
            {event.badge}
          </span>
        </div>

        {/* Institution */}

        {event.institution && (
          <div
            className="
              mt-5 flex items-center gap-2
              text-[0.82rem]
              text-text-light-muted
            "
          >
            <HiOutlineAcademicCap
              size={20}
              className="shrink-0 text-accent"
              aria-hidden="true"
            />

            {event.institution}
          </div>
        )}

        <p
          className="
            mt-3 max-w-[750px]
            text-[0.88rem] leading-relaxed
            text-text-light-muted
          "
        >
          {event.desc}
        </p>

        {/* Competition metrics */}

        <div
          className="
            mt-7 grid
            grid-cols-1 sm:grid-cols-3
            gap-3
          "
        >
          {metrics.map((metric) => {
            const Icon = metric.icon;

            return (
              <div
                key={metric.label}
                className="
                  min-w-0 rounded-2xl

                  border border-accent/20
                  bg-text-light/[0.05]

                  p-4 sm:p-5

                  backdrop-blur-sm
                "
              >
                <Icon size={20} className="text-accent" aria-hidden="true" />

                <p
                  className="
                    mt-4 font-serif
                    text-[clamp(1.6rem,3vw,2.8rem)]
                    font-extrabold
                    leading-none tracking-tight
                    break-words text-text-light
                  "
                >
                  {metric.value}
                </p>

                <p
                  className="
                    mt-3 font-mono
                    text-[0.62rem]
                    tracking-widest text-accent
                  "
                >
                  {metric.label}
                </p>
              </div>
            );
          })}
        </div>

        {/* Team members */}

        {event.team.length > 0 && (
          <div
            className="
              mt-7 border-t
              border-accent/20 pt-6
            "
          >
            <div className="flex items-center gap-2">
              <FaUsers size={18} className="text-accent" aria-hidden="true" />

              <p
                className="
                  font-mono text-[0.7rem]
                  tracking-[0.15em] text-accent
                "
              >
                THE TEAM
              </p>
            </div>

            <div
              className="
                mt-4 grid
                grid-cols-1 sm:grid-cols-2
                lg:grid-cols-4 gap-3
              "
            >
              {event.team.map((member) => {
                const isMe = member === portfolio.name;

                return (
                  <div
                    key={member}
                    className="
                      flex items-center gap-3

                      rounded-xl
                      border border-accent/15
                      bg-text-light/[0.04]

                      px-3 py-3
                    "
                  >
                    <span
                      aria-hidden="true"
                      className={`
                        grid h-9 w-9
                        shrink-0 place-items-center

                        rounded-full

                        font-mono text-[0.72rem]
                        font-bold

                        ${
                          isMe
                            ? "bg-accent text-accent-ink"
                            : "bg-accent/10 text-accent"
                        }
                      `}
                    >
                      {getInitials(member)}
                    </span>

                    <div className="min-w-0">
                      <p
                        className="
                          text-[0.78rem]
                          font-bold
                          text-text-light
                        "
                      >
                        {member}
                      </p>

                      <p
                        className="
                          mt-0.5 text-[0.62rem]
                          text-text-light-muted
                        "
                      >
                        Team member
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Event photograph */}

        {event.image && (
          <EventPhoto key={event.image} src={event.image} name={event.name} />
        )}

        {/* Future event details */}

        {(event.project ||
          event.problemStatement ||
          event.contribution ||
          event.certificate ||
          event.projectUrl ||
          event.venue ||
          event.org) && (
          <div
            className="
              mt-5 rounded-2xl
              bg-bg-card
              text-text-dark p-5
            "
          >
            <EventDetails event={event} />
          </div>
        )}

        {/* Competition tags */}

        <div className="mt-6 flex flex-wrap gap-2">
          {event.tags.map((tag) => (
            <span
              key={tag}
              className="
                rounded-full
                border border-accent/20
                bg-accent/5

                px-3 py-1.5

                font-mono text-[0.62rem]
                text-text-light-muted
              "
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

// =============================================
// COMPETITIVE PROGRAMMING CARD
// =============================================

function CodingCard({
  achievement,
  index,
}: {
  achievement: CodingAchievement;
  index: number;
}) {
  const Icon =
    codingIcons[achievement.icon as keyof typeof codingIcons] ?? FaCode;

  return (
    <article
      className="
        hack-card group relative

        flex min-w-0 flex-col
        overflow-hidden

        rounded-[22px]
        border border-accent/20
        bg-bg-card

        p-5 sm:p-6

        transition-[border-color,box-shadow]

        hover:border-accent
        hover:shadow-[0_10px_25px_rgba(0,0,0,0.06)]
      "
    >
      {/* Decorative index */}

      <div
        aria-hidden="true"
        className="
    pointer-events-none absolute
    right-4 top-4

    font-serif text-4xl
    font-extrabold leading-none

    text-text-muted
  "
      >
        {String(index + 1).padStart(2, "0")}
      </div>

      {/* Icon */}

      <div
        className="
          grid h-11 w-11
          place-items-center
          rounded-xl

          bg-bg-dark text-accent
        "
      >
        <Icon size={20} aria-hidden="true" />
      </div>

      {/* Metric */}

      <p
        className="
          mt-5 font-serif
          text-[clamp(1.8rem,3.5vw,2.8rem)]
          font-extrabold
          leading-tight tracking-tight
          text-text-dark
        "
      >
        {achievement.value}
      </p>

      <h3
        className="
          mt-2 font-serif text-base
          font-extrabold text-text-dark
        "
      >
        {achievement.title}
      </h3>

      <p
        className="
          mt-2 text-[0.8rem]
          leading-relaxed text-text-muted
        "
      >
        {achievement.description}
      </p>

      {/* Platform link */}

      <div className="mt-auto pt-5">
        {achievement.url ? (
          <a
            href={achievement.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`
              inline-flex items-center gap-2
              rounded-full

              border border-accent/20
              bg-panel-light

              px-3 py-1.5

              font-mono text-[0.62rem]
              font-bold text-accent-text

              hover:border-accent
              hover:text-accent-burgundy

              transition-colors

              ${focusClass}
            `}
          >
            {achievement.platform}

            <HiOutlineArrowUpRight size={12} aria-hidden="true" />
          </a>
        ) : (
          <span
            className="
              inline-flex rounded-full

              border border-accent/20
              bg-panel-light

              px-3 py-1.5

              font-mono text-[0.62rem]
              font-bold text-accent-text
            "
          >
            {achievement.platform}
          </span>
        )}
      </div>
    </article>
  );
}

// =============================================
// MAIN ACHIEVEMENTS SECTION
// =============================================

export function HackathonsEditorial() {
  const sectionRef = useRef<HTMLElement>(null);

  const ready = useAppReady();

  const [filter, setFilter] = useState<EventFilter>("All");
  useScrollRefresh([filter]);
  // =============================================
  // EVENT FILTERING
  // =============================================

  const filteredEvents = portfolio.hackathons.filter((event) => {
    switch (filter) {
      case "Finalists":
        return isFinalist(event);

      case "Participation":
        return !isFinalist(event);

      default:
        return true;
    }
  });

  const filteredYears = Array.from(
    new Set(filteredEvents.map((event) => event.date)),
  ).sort((a, b) => b.localeCompare(a));

  const summary = [
    {
      value: String(totalEvents).padStart(2, "0"),
      label: "TECHNICAL EVENTS",
      icon: FaAward,
    },
    {
      value: String(totalFinalists).padStart(2, "0"),
      label: "FINALIST EVENTS",
      icon: FaTrophy,
    },
    {
      value:
        eventYears.length > 1
          ? `${eventYears[eventYears.length - 1]}–${eventYears[0]}`
          : (eventYears[0] ?? "—"),

      label: "COMPETITION JOURNEY",
      icon: HiOutlineCalendarDays,
    },
  ];

  // =============================================
  // SAFE ENTRANCE ANIMATIONS
  // =============================================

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

    const cards = root.querySelectorAll<HTMLElement>(
      "[data-achievement-motion]",
    );

    if (!cards.length) return;

    const ctx = gsap.context(() => {}, root);

    // One observer for every achievement card.

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleCards: HTMLElement[] = [];

        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          const card = entry.target as HTMLElement;

          observer.unobserve(card);

          visibleCards.push(card);
        });

        if (!visibleCards.length) {
          return;
        }

        ctx.add(() => {
          gsap.fromTo(
            visibleCards,
            {
              y: 12,
            },
            {
              y: 0,

              duration: 0.45,

              stagger: 0.035,

              ease: "power3.out",

              immediateRender: false,

              clearProps: "transform",
            },
          );
        });
      },
      {
        threshold: 0,

        rootMargin: "0px 0px -8% 0px",
      },
    );

    cards.forEach((card) => {
      observer.observe(card);
    });

    return () => {
      observer.disconnect();

      ctx.revert();
    };
  }, [ready, filter]);

  return (
    <section
      ref={sectionRef}
      id="hackathons"
      className="
        relative isolate
        overflow-hidden

        border-t border-accent/15

        bg-panel-light
        text-text-dark
      "
    >
      {/* =============================================
          SUBTLE THEME-AWARE BACKGROUND
          ============================================= */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0
        "
        style={{
          background: `
            radial-gradient(
              ellipse at 100% 10%,
              rgb(var(--accent-rgb) / 0.12),
              transparent 40%
            ),
            radial-gradient(
              ellipse at 0% 90%,
              rgb(var(--accent-rgb) / 0.06),
              transparent 45%
            )
          `,
        }}
      />

      <div
        className="
          relative mx-auto
          max-w-[1400px]

          px-[4vw]
          py-[60px] sm:py-[80px]
        "
      >
        {/* =============================================
            SECTION HEADER
            ============================================= */}

        <div
          className="
            flex flex-wrap
            items-end justify-between gap-5

            border-b border-text-dark/20

            pb-6 mb-8
          "
        >
          <div>
            <p
              className="
                font-mono text-[0.72rem]
                font-bold
                tracking-[0.16em]
                text-accent-burgundy
              "
            >
              05 / ACHIEVEMENTS & HACKATHONS
            </p>

            <h2
              className="
                mt-3 font-serif
                text-[clamp(2.1rem,5vw,4rem)]
                font-extrabold
                tracking-tight leading-tight
                text-text-dark
              "
            >
              Beyond the{" "}
              <span
                className="
                  italic
                  text-accent-burgundy
                "
              >
                classroom.
              </span>
            </h2>

            <p
              className="
                mt-3 max-w-[600px]

                text-[0.9rem]
                leading-relaxed
                text-text-muted
              "
            >
              Learning through competition, collaboration and innovation.
            </p>
          </div>

          <span
            className="
              inline-flex items-center gap-2
              rounded-full

              border border-accent/25
              bg-bg-card

              px-4 py-2

              font-mono text-[0.65rem]
              tracking-wide text-accent-text
            "
          >
            <FaAward size={15} aria-hidden="true" />
            LEARN · COMPETE · BUILD
          </span>
        </div>

        {/* =============================================
            COMPETITION SUMMARY
            ============================================= */}

        <div
          className="
            grid grid-cols-1
            sm:grid-cols-3 gap-3
          "
        >
          {summary.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                data-achievement-motion
                className="
                  flex items-center
                  gap-4 min-w-0

                  rounded-2xl
                  border border-accent/20
                  bg-bg-card/80

                  p-4 sm:p-5

                 sm:backdrop-blur-sm
                "
              >
                <div
                  className="
                    grid h-11 w-11
                    shrink-0 place-items-center

                    rounded-xl
                    bg-accent/10
                    text-accent-text
                  "
                >
                  <Icon size={21} aria-hidden="true" />
                </div>

                <div className="min-w-0">
                  <p
                    className="
                      font-serif
                      text-[clamp(1.45rem,2.8vw,2.4rem)]
                      font-extrabold leading-none
                      tracking-tight
                      text-text-dark
                    "
                  >
                    {item.value}
                  </p>

                  <p
                    className="
                      mt-2 font-mono
                      text-[0.58rem]
                      font-bold tracking-wide
                      text-text-muted
                    "
                  >
                    {item.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* =============================================
            EVENT TIMELINE & FILTERS
            ============================================= */}

        <div className="mt-12">
          <div
            className="
              mb-7 flex flex-wrap
              items-center justify-between
              gap-4
            "
          >
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-accent"
              />

              <h3
                className="
                  font-mono text-[0.72rem]
                  font-bold tracking-[0.14em]
                  text-accent-text
                "
              >
                COMPETITION TIMELINE
              </h3>
            </div>

            {/* Filter buttons */}

            <div
              role="group"
              aria-label="Filter competitions"
              className="
                flex flex-wrap items-center
                gap-1.5 rounded-full

                border border-accent/20
                bg-bg-card p-1
              "
            >
              {filters.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={filter === item}
                  onClick={() => setFilter(item)}
                  className={`
                    rounded-full px-4 py-2

                    font-sans
                    text-[0.72rem] font-bold

                    transition-colors

                    ${focusClass}

                    ${
                      filter === item
                        ? "bg-primary-button text-primary-button-ink"
                        : "text-text-muted hover:bg-accent/10 hover:text-text-dark"
                    }
                  `}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <p
            role="status"
            className="
              mb-5 font-mono text-[0.66rem]
              text-text-muted
            "
          >
            Showing {filteredEvents.length} of {totalEvents} events
          </p>

          {/* Timeline groups */}

          <div className="grid gap-9">
            {filteredYears.map((year) => {
              const events = filteredEvents
                .filter((event) => event.date === year)
                .sort(
                  (a, b) =>
                    Number(Boolean(b.result)) - Number(Boolean(a.result)),
                );

              return (
                <div
                  key={year}
                  className="
                    relative
                    border-l border-accent/30

                    pl-5 sm:pl-8
                  "
                >
                  {/* Timeline node */}

                  <span
                    aria-hidden="true"
                    className="
                      absolute -left-[5px] top-3

                      h-[9px] w-[9px]
                      rounded-full

                      border-2 border-panel-light
                      bg-accent
                    "
                  />

                  {/* Year heading */}

                  <div className="mb-5 flex items-center gap-4">
                    <h4
                      className="
                        font-serif text-3xl
                        font-extrabold
                        tracking-tight
                        text-text-dark
                      "
                    >
                      {year || "Other"}
                    </h4>

                    <span
                      className="
                        font-mono text-[0.62rem]
                        tracking-widest
                        text-text-muted
                      "
                    >
                      {String(events.length).padStart(2, "0")}{" "}
                      {events.length === 1 ? "EVENT" : "EVENTS"}
                    </span>

                    <div
                      aria-hidden="true"
                      className="h-px flex-1 bg-accent/20"
                    />
                  </div>

                  {/* Year event cards */}

                  <div className="grid gap-4 md:grid-cols-2">
                    {events.map((event) =>
                      event.result ? (
                        <div
                          key={event.id}
                          data-achievement-motion
                          className="min-w-0 md:col-span-2"
                        >
                          <CompetitionResultsCard event={event} />
                        </div>
                      ) : (
                        <div
                          key={event.id}
                          data-achievement-motion
                          className="min-w-0"
                        >
                          <CompetitionCard event={event} />
                        </div>
                      ),
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Empty filter state */}

          {filteredEvents.length === 0 && (
            <div
              className="
                rounded-2xl
                border border-accent/20
                bg-bg-card
                p-8 text-center
              "
            >
              <p className="text-sm text-text-muted">
                No events in this category yet.
              </p>

              <button
                type="button"
                onClick={() => setFilter("All")}
                className={`
                  mt-4 rounded-full
                  bg-primary-button
                  text-primary-button-ink

                  px-5 py-2
                  text-xs font-bold

                  ${focusClass}
                `}
              >
                View All Events
              </button>
            </div>
          )}
        </div>

        {/* =============================================
            COMPETITIVE PROGRAMMING DASHBOARD
            ============================================= */}

        <div
          className="
            mt-14 border-t
            border-accent/25 pt-8
          "
        >
          <div
            className="
              flex flex-wrap
              items-end justify-between
              gap-4 mb-6
            "
          >
            <div>
              <p
                className="
                  font-mono text-[0.7rem]
                  font-bold tracking-[0.15em]
                  text-accent-text
                "
              >
                PROBLEM SOLVING
              </p>

              <h3
                className="
                  mt-2 font-serif
                  text-[clamp(1.7rem,3.6vw,2.6rem)]
                  font-extrabold
                  tracking-tight text-text-dark
                "
              >
                Competitive programming.
              </h3>
            </div>

            <span
              className="
                font-mono text-[0.65rem]
                tracking-wide text-text-muted
              "
            >
              CONSISTENCY OVER COMFORT
            </span>
          </div>

          <div
            className="
              grid grid-cols-1
              sm:grid-cols-2
              xl:grid-cols-4
              gap-4
            "
          >
            {portfolio.codingAchievements.map((achievement, index) => (
              <div
                key={achievement.id}
                data-achievement-motion
                className="min-w-0"
              >
                <CodingCard achievement={achievement} index={index} />
              </div>
            ))}
          </div>

          {/* Coding platform links */}

          <div
            className="
              mt-7 flex flex-wrap
              items-center justify-center
              gap-3
            "
          >
            <a
              href={portfolio.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className={`
                inline-flex items-center gap-2

                rounded-full
                bg-primary-button
                text-primary-button-ink

                px-6 py-3

                font-mono text-[0.68rem]
                font-bold tracking-wide

                hover:bg-primary-hover
                transition-colors

                ${focusClass}
              `}
            >
              <FaCode size={15} aria-hidden="true" />
              LEETCODE PROFILE
              <HiOutlineArrowUpRight size={13} aria-hidden="true" />
            </a>

            <a
              href={portfolio.hackerrank}
              target="_blank"
              rel="noopener noreferrer"
              className={`
                inline-flex items-center gap-2

                rounded-full
                border border-accent/35

                px-6 py-3

                font-mono text-[0.68rem]
                font-bold tracking-wide

                text-text-dark

                hover:bg-accent/10
                transition-colors

                ${focusClass}
              `}
            >
              <FaStar size={14} aria-hidden="true" />
              HACKERRANK PROFILE
              <HiOutlineArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* =============================================
            SECTION FOOTER
            ============================================= */}

        <div
          className="
            mt-10 flex items-center
            justify-center gap-4
          "
        >
          <span aria-hidden="true" className="h-px flex-1 bg-accent/20" />

          <span
            className="
              font-mono text-[0.62rem]
              tracking-[0.14em]
              text-center text-text-muted
            "
          >
            KEEP LEARNING · KEEP BUILDING
          </span>

          <span aria-hidden="true" className="h-px flex-1 bg-accent/20" />
        </div>
      </div>
    </section>
  );
}
