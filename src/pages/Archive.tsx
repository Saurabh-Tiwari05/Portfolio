import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import { ThemeSwitcher } from "@/components/ThemeSwitcher";
import { NeuralBackground } from "@/components/editorial/NeuralBackground";
import { portfolio } from "@/data/portfolio";

import {
  FaGithub,
  FaCode,
  FaTrophy,
  FaAward,
  FaSearch,
  FaArrowLeft,
  FaExternalLinkAlt,
  FaGraduationCap,
  FaChartLine,
  FaStar,
  FaUsers,
  FaAmazon,
  FaFilePdf,
  FaDownload,
  FaTimes,
} from "react-icons/fa";

import { SiGooglecloud } from "react-icons/si";

// =====================================================
// TYPES
// =====================================================

type ArchiveFilter =
  | "all"
  | "projects"
  | "hackathons"
  | "achievements"
  | "certifications";

type Certificate = (typeof portfolio.certifications)[number];

type Hackathon = (typeof portfolio.hackathons)[number];

type CodingAchievement = (typeof portfolio.codingAchievements)[number];

type DocumentPreview = {
  src: string;
  title: string;
  type: "pdf" | "image";
};

// =====================================================
// SHARED STYLES
// =====================================================

const focusClass =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent";

const primaryButton = `
  inline-flex items-center justify-center gap-2
  rounded-full bg-primary-button
  px-4 py-2.5
  font-mono text-[0.66rem] font-bold
  text-primary-button-ink
  hover:bg-primary-hover transition-colors
  ${focusClass}
`;

const secondaryButton = `
  inline-flex items-center justify-center gap-2
  rounded-full border border-accent/30
  bg-bg-card px-4 py-2.5
  font-mono text-[0.66rem] font-bold
  text-text-dark hover:bg-accent/10
  transition-colors
  ${focusClass}
`;

const cardClass = `
  group relative min-w-0
  rounded-[22px] border border-accent/20
  bg-bg-card
  hover:border-accent/50
  hover:shadow-[0_12px_35px_rgba(0,0,0,0.06)]
  transition-[border-color,box-shadow]
`;

// =====================================================
// PROJECT VISUAL CONFIGURATION
// =====================================================

const projectVisuals: Record<
  string,
  {
    accent: string;
    symbol: string;
  }
> = {
  "01": {
    accent: "#C89B3C",
    symbol: "ZP",
  },

  "02": {
    accent: "#A78BFA",
    symbol: "</>",
  },

  "03": {
    accent: "#60A5FA",
    symbol: "AI",
  },

  "04": {
    accent: "#5EEAD4",
    symbol: "+",
  },

  "05": {
    accent: "#F9A8D4",
    symbol: "B",
  },

  "06": {
    accent: "#86EFAC",
    symbol: "P",
  },
};

// =====================================================
// CENTRALIZED ARCHIVE DATA
// =====================================================

const allProjects = [
  ...portfolio.projectsFeatured,
  ...portfolio.projectsSecondary,
].map((project) => ({
  ...project,

  featured: portfolio.featuredProjectIds.includes(project.id),

  visual: projectVisuals[project.id] ?? {
    accent: "#C89B3C",
    symbol: "</>",
  },
}));

type ArchiveProject = (typeof allProjects)[number];

const hackathons = portfolio.hackathons;

const achievements = portfolio.codingAchievements;

const certifications = portfolio.certifications;

const totalItems =
  allProjects.length +
  hackathons.length +
  achievements.length +
  certifications.length;

const projectCategories = [
  "All Projects",
  "Featured",
  ...Array.from(new Set(allProjects.map((project) => project.category))),
];

const certificateCategories = [
  "All Credentials",
  ...Array.from(
    new Set(certifications.map((certificate) => certificate.group)),
  ),
];

const archiveFilters: {
  key: ArchiveFilter;
  label: string;
  count: number;
}[] = [
  {
    key: "all",
    label: "All",
    count: totalItems,
  },
  {
    key: "projects",
    label: "Projects",
    count: allProjects.length,
  },
  {
    key: "hackathons",
    label: "Competitions",
    count: hackathons.length,
  },
  {
    key: "achievements",
    label: "Achievements",
    count: achievements.length,
  },
  {
    key: "certifications",
    label: "Credentials",
    count: certifications.length,
  },
];

// =====================================================
// HASH ROUTING
// =====================================================

const hashMap: Record<string, ArchiveFilter> = {
  all: "all",

  projects: "projects",
  "archive-projects": "projects",

  hackathons: "hackathons",
  hacks: "hackathons",
  competitions: "hackathons",
  "archive-hacks": "hackathons",

  achievements: "achievements",
  "archive-achievements": "achievements",

  certifications: "certifications",
  credentials: "certifications",
  certs: "certifications",
  "archive-certs": "certifications",
};

// =====================================================
// SEARCH HELPER
// =====================================================

function matchesSearch(
  query: string,
  values: (string | number | undefined | null)[],
) {
  const searchableText = values
    .filter((value) => value !== undefined && value !== null)
    .join(" ")
    .toLowerCase();

  return query
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => searchableText.includes(word));
}

// =====================================================
// INITIALS HELPER
// =====================================================

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

// =====================================================
// REUSABLE IMAGE COMPONENT
// =====================================================

function ImageWithFallback({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (!src || failedSrc === src) return null;

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailedSrc(src)}
      className={className}
    />
  );
}

// =====================================================
// SECTION HEADING
// =====================================================

function ArchiveSectionHeading({
  number,
  title,
  description,
  count,
}: {
  number: string;
  title: string;
  description: string;
  count: number;
}) {
  return (
    <div
      className="
      flex flex-wrap items-end
      justify-between gap-4
      border-b border-text-dark/15 pb-5
    "
    >
      <div>
        <p
          className="
          font-mono text-[0.66rem]
          font-bold tracking-[0.16em]
          text-accent-burgundy
        "
        >
          {number} / COLLECTION
        </p>

        <h2
          className="
          mt-2 font-serif
          text-[clamp(1.8rem,4vw,2.8rem)]
          font-extrabold tracking-tight
          text-text-dark
        "
        >
          {title}
        </h2>

        <p
          className="
          mt-2 text-[0.85rem]
          leading-relaxed text-text-muted
        "
        >
          {description}
        </p>
      </div>

      <span
        className="
        rounded-full border border-accent/25
        bg-bg-card px-4 py-2
        font-mono text-[0.66rem]
        text-text-muted
      "
      >
        {count} {count === 1 ? "entry" : "entries"}
      </span>
    </div>
  );
}

// =====================================================
// REUSABLE FILTER BUTTONS
// =====================================================

function CategoryFilters({
  options,
  selected,
  onChange,
  label,
}: {
  options: string[];
  selected: string;
  onChange: (value: string) => void;
  label: string;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={selected === option}
          onClick={() => onChange(option)}
          className={`
            rounded-full border px-3.5 py-2
            font-mono text-[0.66rem] font-bold
            transition-colors
            ${focusClass}
            ${
              selected === option
                ? "border-accent bg-accent text-accent-ink"
                : "border-accent/20 bg-bg-card text-text-dark hover:border-accent"
            }
          `}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

// =====================================================
// EMPTY RESULTS
// =====================================================

function EmptyState({
  title,
  onReset,
}: {
  title: string;
  onReset: () => void;
}) {
  return (
    <div
      className="
      mt-5 rounded-[22px]
      border border-dashed border-accent/30
      bg-bg-card p-10 text-center
    "
    >
      <FaSearch
        size={26}
        className="mx-auto text-accent-text"
        aria-hidden="true"
      />

      <h3
        className="
        mt-4 font-serif text-xl font-extrabold
        text-text-dark
      "
      >
        {title}
      </h3>

      <p className="mt-2 text-sm text-text-muted">
        Try another search term or category.
      </p>

      <button
        type="button"
        onClick={onReset}
        className={`${primaryButton} mt-5`}
      >
        RESET FILTERS
      </button>
    </div>
  );
}

// =====================================================
// PROJECT CARD
// =====================================================

function ProjectCard({ project }: { project: ArchiveProject }) {
  return (
    <article
      className={`
      ${cardClass}
      flex h-full flex-col overflow-hidden
    `}
    >
      {/* Project cover */}

      <div
        className="
        relative flex min-h-[210px]
        items-center justify-center
        overflow-hidden bg-bg-dark
      "
      >
        {/* Technical background */}

        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",

            backgroundSize: "30px 30px",
          }}
        />

        {/* Accent glow */}

        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse at center, ${project.visual.accent}22, transparent 70%)`,
          }}
        />

        {/* Decorative rings */}

        {[120, 160, 200].map((size) => (
          <div
            key={size}
            aria-hidden="true"
            className="
              absolute rounded-full border
              transition-transform duration-500
              group-hover:scale-110
              motion-reduce:transform-none
            "
            style={{
              width: size,
              height: size,
              borderColor: `${project.visual.accent}22`,
            }}
          />
        ))}

        <span
          aria-hidden="true"
          className="
            relative font-mono text-[3.5rem]
            font-bold leading-none
          "
          style={{
            color: project.visual.accent,
          }}
        >
          {project.visual.symbol}
        </span>

        {/* Actual project screenshot */}

        <ImageWithFallback
          src={project.image}
          alt={`${project.title} application screenshot`}
          className="
            absolute inset-0 h-full w-full
            object-cover object-center
            transition-transform duration-500
            group-hover:scale-[1.03]
            motion-reduce:transform-none
          "
        />

        {/* Project identifier */}

        <span
          className="
          absolute left-4 top-4
          rounded-full bg-bg-dark/90
          border border-text-light/15
          px-3 py-1
          font-mono text-[0.62rem]
          text-text-light
        "
        >
          {project.id} / PROJECT
        </span>

        {project.featured && (
          <span
            className="
            absolute right-4 top-4
            rounded-full bg-accent
            px-3 py-1
            font-mono text-[0.58rem]
            font-bold text-accent-ink
          "
          >
            FEATURED
          </span>
        )}

        <span
          className="
            absolute bottom-4 left-4
            rounded-full border bg-bg-dark/90
            px-3 py-1
            font-mono text-[0.62rem]
          "
          style={{
            color: project.visual.accent,

            borderColor: `${project.visual.accent}40`,
          }}
        >
          {project.category}
        </span>

        {project.status && (
          <span
            className="
            absolute bottom-4 right-4
            rounded-full bg-bg-dark/90
            border border-text-light/15
            px-2.5 py-1
            font-mono text-[0.56rem]
            text-text-light
          "
          >
            {project.status.toUpperCase()}
          </span>
        )}
      </div>

      {/* Project information */}

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3
          className="
          font-serif text-[1.65rem]
          font-extrabold leading-tight
          tracking-tight text-text-dark
        "
        >
          {project.title}
        </h3>

        <p
          className="
          mt-2 font-mono text-[0.70rem]
          leading-relaxed text-accent-burgundy
        "
        >
          {project.subtitle}
        </p>

        <p
          className="
          mt-4 text-[0.84rem]
          leading-[1.75] text-text-muted
        "
        >
          {project.desc}
        </p>

        {/* Technology tags */}

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="
                rounded-md
                border border-accent/15
                bg-panel-light
                px-2.5 py-1.5
                font-mono text-[0.62rem]
                text-text-muted
              "
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Project links */}

        <div className="mt-auto pt-6">
          <div
            className="
            flex flex-wrap gap-2
            border-t border-accent/15 pt-4
          "
          >
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className={primaryButton}
              >
                <FaGithub size={14} aria-hidden="true" />
                SOURCE CODE
              </a>
            )}

            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className={secondaryButton}
              >
                LIVE DEMO
                <FaExternalLinkAlt size={10} aria-hidden="true" />
              </a>
            )}

            {!project.github && !project.live && (
              <span
                className="
                flex items-center gap-2
                font-mono text-[0.64rem]
                text-text-muted
              "
              >
                <span
                  className="
                  h-1.5 w-1.5 rounded-full bg-accent
                "
                />
                Project links coming soon
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

// =====================================================
// COMPETITION CARD
// =====================================================

function CompetitionCard({ event }: { event: Hackathon }) {
  const finalist = event.role.toLowerCase() === "finalist";

  const isAmazon = event.name.toLowerCase().includes("amazon");

  const Icon = isAmazon ? FaAmazon : finalist ? FaTrophy : FaAward;

  return (
    <article
      className={`
      ${cardClass}
      flex h-full flex-col p-5 sm:p-7
    `}
    >
      {/* Event heading */}

      <div className="flex items-start justify-between gap-3">
        <div
          className="
          grid h-12 w-12 shrink-0
          place-items-center rounded-2xl
          bg-bg-dark text-accent
        "
        >
          <Icon size={24} aria-hidden="true" />
        </div>

        <span
          className={`
          rounded-full px-3 py-1.5
          font-mono text-[0.62rem] font-bold
          ${
            finalist
              ? "bg-accent text-accent-ink"
              : "border border-accent/25 bg-panel-light text-accent-text"
          }
        `}
        >
          {event.badge || event.role}
        </span>
      </div>

      <p
        className="
        mt-5 font-mono text-[0.64rem]
        tracking-wider text-accent-burgundy
      "
      >
        {event.category.toUpperCase()}
      </p>

      <h3
        className="
        mt-2 font-serif
        text-[clamp(1.4rem,3vw,2rem)]
        font-extrabold leading-tight
        text-text-dark
      "
      >
        {event.name}
      </h3>

      <p
        className="
        mt-2 font-mono text-[0.68rem]
        text-text-muted
      "
      >
        {[event.date, event.role].filter(Boolean).join(" · ")}
      </p>

      <p
        className="
        mt-4 text-[0.85rem]
        leading-relaxed text-text-muted
      "
      >
        {event.desc}
      </p>

      {event.institution && (
        <div
          className="
          mt-4 flex items-start gap-2
          text-xs leading-relaxed text-text-muted
        "
        >
          <FaGraduationCap
            size={17}
            className="shrink-0 text-accent-text"
            aria-hidden="true"
          />

          {event.institution}
        </div>
      )}

      {/* Competition results */}

      {event.result && (
        <div
          className="
          mt-5 grid grid-cols-1
          min-[480px]:grid-cols-3 gap-2
        "
        >
          {[
            {
              value: `#${event.result.rank}`,
              label: "RANK",
            },
            {
              value: event.result.score,
              label: "SCORE",
            },
            {
              value: String(event.result.teamSize),
              label: "TEAM SIZE",
            },
          ].map((metric) => (
            <div
              key={metric.label}
              className="
                rounded-xl
                border border-accent/20
                bg-bg-dark p-3
                text-text-light
              "
            >
              <p
                className="
                font-serif
                text-[clamp(1.2rem,2.2vw,1.8rem)]
                font-extrabold break-words
                text-accent
              "
              >
                {metric.value}
              </p>

              <p
                className="
                mt-1 font-mono text-[0.58rem]
                tracking-wider text-text-light-muted
              "
              >
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Team members */}

      {event.team.length > 0 && (
        <div
          className="
          mt-6 border-t border-accent/15 pt-5
        "
        >
          <div className="flex items-center gap-2">
            <FaUsers
              size={17}
              className="text-accent-text"
              aria-hidden="true"
            />

            <span
              className="
              font-mono text-[0.64rem]
              font-bold tracking-wider
              text-accent-text
            "
            >
              THE TEAM
            </span>
          </div>

          <div
            className="
            mt-3 grid gap-2 sm:grid-cols-2
          "
          >
            {event.team.map((member) => (
              <div
                key={member}
                className="
                  flex items-center gap-2
                  rounded-lg bg-panel-light
                  border border-accent/15 p-2.5
                "
              >
                <span
                  aria-hidden="true"
                  className="
                    grid h-8 w-8 shrink-0
                    place-items-center rounded-full
                    bg-accent/15 text-accent-text
                    font-mono text-[0.65rem]
                    font-bold
                  "
                >
                  {getInitials(member)}
                </span>

                <span
                  className="
                  text-[0.75rem] font-bold
                  text-text-dark
                "
                >
                  {member}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Optional event photograph */}

      {event.image && (
        <ImageWithFallback
          src={event.image}
          alt={`${event.name} event photograph`}
          className="
            mt-5 aspect-video w-full
            rounded-xl border border-accent/20
            object-cover
          "
        />
      )}

      {/* Expandable additional event information */}

      {(event.project ||
        event.problemStatement ||
        event.contribution ||
        event.venue ||
        event.org) && (
        <details
          className="
          mt-5 rounded-xl
          border border-accent/15
          bg-panel-light p-4
        "
        >
          <summary
            className={`
            cursor-pointer rounded-sm
            font-mono text-[0.66rem]
            font-bold text-accent-text
            ${focusClass}
          `}
          >
            EVENT DETAILS
          </summary>

          <div className="mt-4 grid gap-3">
            {[
              {
                label: "Organization",
                value: event.org,
              },
              {
                label: "Venue",
                value: event.venue,
              },
              {
                label: "Project",
                value: event.project,
              },
              {
                label: "Problem statement",
                value: event.problemStatement,
              },
              {
                label: "My contribution",
                value: event.contribution,
              },
            ]
              .filter((item) => item.value)
              .map((item) => (
                <div key={item.label}>
                  <p
                    className="
                    font-mono text-[0.6rem]
                    uppercase tracking-wider
                    text-accent-text
                  "
                  >
                    {item.label}
                  </p>

                  <p
                    className="
                    mt-1 text-sm leading-relaxed
                    text-text-muted
                  "
                  >
                    {item.value}
                  </p>
                </div>
              ))}
          </div>
        </details>
      )}

      {/* Tags */}

      <div className="mt-auto pt-5">
        <div className="flex flex-wrap gap-2">
          {event.tags.map((tag) => (
            <span
              key={tag}
              className="
                rounded-full border border-accent/20
                bg-panel-light px-2.5 py-1
                font-mono text-[0.60rem]
                text-text-muted
              "
            >
              {tag}
            </span>
          ))}
        </div>

        {(event.certificate || event.projectUrl) && (
          <div className="mt-4 flex flex-wrap gap-2">
            {event.certificate && (
              <a
                href={event.certificate}
                target="_blank"
                rel="noopener noreferrer"
                className={secondaryButton}
              >
                CERTIFICATE ↗
              </a>
            )}

            {event.projectUrl && (
              <a
                href={event.projectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={primaryButton}
              >
                VIEW PROJECT ↗
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

// =====================================================
// CODING ACHIEVEMENT CARD
// =====================================================

const codingIcons = {
  code: FaCode,
  chart: FaChartLine,
  trophy: FaTrophy,
  star: FaStar,
};

function AchievementCard({ achievement }: { achievement: CodingAchievement }) {
  const Icon =
    codingIcons[achievement.icon as keyof typeof codingIcons] ?? FaCode;

  return (
    <article
      className={`
      ${cardClass}
      flex h-full flex-col p-5 sm:p-6
    `}
    >
      <div
        className="
        grid h-11 w-11 place-items-center
        rounded-xl bg-bg-dark text-accent
      "
      >
        <Icon size={20} aria-hidden="true" />
      </div>

      <p
        className="
        mt-5 font-serif
        text-[clamp(1.8rem,3.5vw,2.8rem)]
        font-extrabold tracking-tight
        leading-tight text-text-dark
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

      <div className="mt-auto pt-5">
        {achievement.url ? (
          <a
            href={achievement.url}
            target="_blank"
            rel="noopener noreferrer"
            className={secondaryButton}
          >
            {achievement.platform} ↗
          </a>
        ) : (
          <span
            className="
            font-mono text-[0.65rem]
            text-accent-text
          "
          >
            {achievement.platform}
          </span>
        )}
      </div>
    </article>
  );
}

// =====================================================
// CERTIFICATE ISSUER
// =====================================================

function IssuerLogo({ issuer }: { issuer: string }) {
  const normalized = issuer.toLowerCase();

  if (normalized === "ibm") {
    return (
      <div
        aria-hidden="true"
        className="
          grid h-12 w-12 shrink-0
          place-items-center rounded-xl
          bg-[#0F62FE] text-white
        "
      >
        <span
          className="
          font-sans text-lg
          font-black tracking-tight
        "
        >
          IBM
        </span>
      </div>
    );
  }

  if (normalized.includes("google cloud")) {
    return (
      <div
        aria-hidden="true"
        className="
          grid h-12 w-12 shrink-0
          place-items-center rounded-xl
          border border-black/10
          bg-white text-[#4285F4]
        "
      >
        <SiGooglecloud size={29} />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="
        grid h-12 w-12 shrink-0
        place-items-center rounded-xl
        bg-bg-dark text-accent
      "
    >
      <FaGraduationCap size={24} />
    </div>
  );
}

// =====================================================
// CERTIFICATE CARD
// PDF AND IMAGE SUPPORT
// =====================================================

function CertificateCard({
  certificate,
  onPreview,
}: {
  certificate: Certificate;
  onPreview: (document: DocumentPreview) => void;
}) {
  const documentUrl = certificate.pdf || certificate.image;

  const documentType: "pdf" | "image" = certificate.pdf ? "pdf" : "image";

  return (
    <article
      className={`
      ${cardClass}
      flex h-full flex-col
      overflow-hidden
    `}
    >
      {/* Document preview cover */}

      <div
        className="
        relative flex min-h-[160px]
        items-center justify-center
        overflow-hidden bg-panel-light
        border-b border-accent/15
      "
      >
        {/* Decorative document graphic */}

        <div
          aria-hidden="true"
          className="
            relative flex h-[112px] w-[92px]
            flex-col items-center justify-center
            rounded-lg border border-accent/25
            bg-bg-card shadow-md
            rotate-[-5deg]
            group-hover:rotate-0
            transition-transform duration-300
            motion-reduce:transform-none
          "
        >
          {certificate.pdf ? (
            <FaFilePdf size={34} className="text-accent-text" />
          ) : (
            <FaGraduationCap size={34} className="text-accent-text" />
          )}

          <span
            className="
            mt-3 h-1 w-12 rounded-full
            bg-accent/30
          "
          />

          <span
            className="
            mt-2 h-1 w-8 rounded-full
            bg-accent/20
          "
          />

          <span
            className="
            mt-3 font-mono text-[0.52rem]
            text-text-muted
          "
          >
            {certificate.pdf ? "PDF" : "CREDENTIAL"}
          </span>
        </div>

        {/* Actual certificate thumbnail, if provided */}

        <ImageWithFallback
          src={certificate.image}
          alt={`${certificate.name} certificate`}
          className="
            absolute inset-0 h-full w-full
            object-contain bg-white
          "
        />

        <span
          className="
          absolute left-3 top-3
          rounded-full bg-primary-button
          px-3 py-1
          font-mono text-[0.62rem] font-bold
          text-primary-button-ink
        "
        >
          {certificate.year}
        </span>

        {certificate.pdf && (
          <span
            className="
            absolute right-3 top-3
            rounded-full border border-accent/25
            bg-bg-card px-2.5 py-1
            font-mono text-[0.58rem]
            font-bold text-accent-text
          "
          >
            PDF DOCUMENT
          </span>
        )}
      </div>

      {/* Certificate information */}

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center gap-3">
          <IssuerLogo issuer={certificate.issuer} />

          <div>
            <p
              className="
              text-sm font-bold text-text-dark
            "
            >
              {certificate.issuer}
            </p>

            <p
              className="
              mt-1 font-mono text-[0.65rem]
              text-text-muted
            "
            >
              via {certificate.platform}
            </p>
          </div>
        </div>

        <p
          className="
          mt-5 font-mono text-[0.62rem]
          tracking-wider text-accent-burgundy
        "
        >
          {certificate.category.toUpperCase()}
        </p>

        <h3
          className="
          mt-2 font-serif text-[1.35rem]
          font-extrabold leading-snug
          text-text-dark
        "
        >
          {certificate.name}
        </h3>

        <p
          className="
          mt-3 font-mono text-[0.68rem]
          text-text-muted
        "
        >
          {certificate.date}
        </p>

        {/* Certificate skills */}

        <div className="mt-4 flex flex-wrap gap-1.5">
          {certificate.skills.map((skill) => (
            <span
              key={skill}
              className="
                rounded-md border border-accent/15
                bg-panel-light px-2.5 py-1.5
                font-mono text-[0.61rem]
                text-text-muted
              "
            >
              {skill}
            </span>
          ))}
        </div>

        <div className="mt-auto pt-5">
          {/* Credential ID */}

          {certificate.credentialId && (
            <div
              className="
              rounded-xl border border-accent/15
              bg-panel-light px-3 py-2.5
            "
            >
              <p
                className="
                font-mono text-[0.55rem]
                tracking-widest text-text-muted
              "
              >
                CREDENTIAL ID
              </p>

              <p
                className="
                mt-1 font-mono text-[0.72rem]
                font-bold break-all text-text-dark
              "
              >
                {certificate.credentialId}
              </p>
            </div>
          )}

          {/* Certificate actions */}

          <div className="mt-4 grid gap-2">
            {documentUrl && (
              <button
                type="button"
                onClick={() =>
                  onPreview({
                    src: documentUrl,
                    title: certificate.name,
                    type: documentType,
                  })
                }
                className={primaryButton}
              >
                {documentType === "pdf" ? (
                  <FaFilePdf size={14} aria-hidden="true" />
                ) : (
                  <FaAward size={14} aria-hidden="true" />
                )}
                PREVIEW CERTIFICATE
              </button>
            )}

            {certificate.credentialUrl && (
              <a
                href={certificate.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={secondaryButton}
              >
                VERIFY CREDENTIAL
                <FaExternalLinkAlt size={10} aria-hidden="true" />
              </a>
            )}

            {documentUrl && (
              <a
                href={documentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`
                  py-2 text-center
                  font-mono text-[0.62rem]
                  text-accent-text
                  hover:text-accent-burgundy
                  ${focusClass}
                `}
              >
                Open original document ↗
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

// =====================================================
// PDF / IMAGE DOCUMENT VIEWER
// =====================================================

function CertificateViewer({
  document,
  onClose,
}: {
  document: DocumentPreview;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  const closeViewer = () => {
    dialogRef.current?.close();
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      data-lenis-prevent
      aria-label={`${document.title} preview`}
      onCancel={(event) => {
        event.preventDefault();
        closeViewer();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          closeViewer();
        }
      }}
      className="
        fixed inset-0 m-auto
        h-[92dvh] w-[96vw]
        max-w-[1200px] max-h-none

        overflow-hidden rounded-[22px]
        border border-accent/25

        bg-bg-light text-text-dark

        p-0 shadow-2xl
        backdrop:bg-black/80
        backdrop:backdrop-blur-md
      "
    >
      <div className="flex h-full flex-col">
        {/* =====================================
            VIEWER HEADER
            ===================================== */}

        <div
          className="
            flex shrink-0 items-center
            justify-between gap-3

            border-b border-accent/20
            px-4 py-4 sm:px-6
          "
        >
          <div className="min-w-0">
            <p
              className="
                font-mono text-[0.58rem]
                tracking-widest text-accent-text
              "
            >
              CREDENTIAL VIEWER
            </p>

            <h2
              className="
                mt-1 truncate font-serif
                text-sm sm:text-lg

                font-extrabold text-text-dark
              "
            >
              {document.title}
            </h2>
          </div>

          <button
            type="button"
            autoFocus
            aria-label="Close certificate viewer"
            onClick={closeViewer}
            className={`
              grid h-10 w-10 shrink-0
              place-items-center rounded-full

              bg-primary-button
              text-primary-button-ink

              hover:bg-primary-hover

              ${focusClass}
            `}
          >
            <FaTimes size={16} />
          </button>
        </div>

        {/* =====================================
            DOCUMENT DISPLAY
            ===================================== */}

        <div
          data-lenis-prevent
          className="
            min-h-0 flex-1 overflow-auto
            overscroll-contain

            bg-panel-light p-2 sm:p-4
          "
        >
          {document.type === "pdf" ? (
            <iframe
              src={document.src}
              title={document.title}
              className="
                h-full min-h-[200px] w-full

                rounded-lg
                border border-accent/15
                bg-white
              "
            />
          ) : (
            <div
              className="
                grid min-h-full
                place-items-center
              "
            >
              <img
                src={document.src}
                alt={document.title}
                className="
                  max-h-full max-w-full

                  rounded-lg
                  object-contain
                  bg-white
                "
              />
            </div>
          )}
        </div>

        {/* =====================================
            VIEWER FOOTER
            ===================================== */}

        <div
          className="
            flex shrink-0 flex-wrap
            items-center justify-between gap-3

            border-t border-accent/20
            bg-bg-light

            px-4 py-4 sm:px-6
          "
        >
          <p
            className="
              max-w-[400px]

              text-[0.7rem]
              leading-relaxed
              text-text-muted
            "
          >
            If the document does not display in your browser, open the original
            file directly.
          </p>

          <div className="flex flex-wrap gap-2">
            <a
              href={document.src}
              target="_blank"
              rel="noopener noreferrer"
              className={secondaryButton}
            >
              OPEN ORIGINAL ↗
            </a>

            {document.type === "pdf" && (
              <a href={document.src} download className={primaryButton}>
                <FaDownload size={13} aria-hidden="true" />
                DOWNLOAD PDF
              </a>
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
}

// =====================================================
// MAIN ARCHIVE PAGE
// =====================================================

export default function Archive() {
  const location = useLocation();

  const navigate = useNavigate();

  const filter = hashMap[location.hash.replace(/^#/, "")] ?? "all";

  const [projectFilter, setProjectFilter] = useState("All Projects");

  const [certificateFilter, setCertificateFilter] = useState("All Credentials");

  const [search, setSearch] = useState("");

  const [preview, setPreview] = useState<DocumentPreview | null>(null);

  const query = search.trim().toLowerCase();

  // ===================================================
  // ARCHIVE TAB NAVIGATION
  // ===================================================

  const changeFilter = (next: ArchiveFilter) => {
    setProjectFilter("All Projects");

    setCertificateFilter("All Credentials");

    navigate(next === "all" ? "/archive" : `/archive#${next}`);
  };

  const resetFilters = () => {
    setSearch("");

    setProjectFilter("All Projects");

    setCertificateFilter("All Credentials");
  };

  // ===================================================
  // FILTER PROJECTS
  // ===================================================

  const filteredProjects = allProjects.filter((project) => {
    const matchesCategory =
      projectFilter === "All Projects" ||
      (projectFilter === "Featured"
        ? project.featured
        : project.category === projectFilter);

    return (
      matchesCategory &&
      matchesSearch(query, [
        project.title,
        project.subtitle,
        project.desc,
        project.category,
        project.status,
        ...project.tags,
      ])
    );
  });

  // ===================================================
  // FILTER COMPETITIONS
  // ===================================================

  const filteredHackathons = hackathons.filter((event) =>
    matchesSearch(query, [
      event.name,
      event.org,
      event.category,
      event.date,
      event.role,
      event.desc,
      event.project,
      event.problemStatement,
      event.contribution,
      event.institution,
      event.badge,
      event.result?.rank,
      event.result?.score,
      ...event.tags,
      ...event.team,
    ]),
  );

  // ===================================================
  // FILTER ACHIEVEMENTS
  // ===================================================

  const filteredAchievements = achievements.filter((achievement) =>
    matchesSearch(query, [
      achievement.title,
      achievement.value,
      achievement.platform,
      achievement.description,
    ]),
  );

  // ===================================================
  // FILTER CERTIFICATIONS
  // ===================================================

  const filteredCertifications = certifications.filter((certificate) => {
    const matchesCategory =
      certificateFilter === "All Credentials" ||
      certificate.group === certificateFilter;

    return (
      matchesCategory &&
      matchesSearch(query, [
        certificate.name,
        certificate.issuer,
        certificate.platform,
        certificate.category,
        certificate.group,
        certificate.year,
        certificate.date,
        certificate.credentialId,
        ...certificate.skills,
      ])
    );
  });

  // ===================================================
  // SECTION VISIBILITY
  // ===================================================

  const show = (section: Exclude<ArchiveFilter, "all">, count: number) =>
    filter === section || (filter === "all" && count > 0);

  const visibleCount =
    (show("projects", filteredProjects.length) ? filteredProjects.length : 0) +
    (show("hackathons", filteredHackathons.length)
      ? filteredHackathons.length
      : 0) +
    (show("achievements", filteredAchievements.length)
      ? filteredAchievements.length
      : 0) +
    (show("certifications", filteredCertifications.length)
      ? filteredCertifications.length
      : 0);

  const summary = [
    {
      label: "PROJECTS",
      value: allProjects.length,
      icon: FaCode,
    },
    {
      label: "COMPETITIONS",
      value: hackathons.length,
      icon: FaTrophy,
    },
    {
      label: "CODING MILESTONES",
      value: achievements.length,
      icon: FaChartLine,
    },
    {
      label: "CREDENTIALS",
      value: certifications.length,
      icon: FaGraduationCap,
    },
  ];

  return (
    <div
      className="
      min-h-screen bg-bg-light text-text-dark
    "
    >
      {/* =================================================
          FLOATING ARCHIVE NAVBAR
          ================================================= */}

      <header
        className="
        sticky top-0 z-[900]
        px-3 pt-3 sm:px-[3vw] sm:pt-4
        pointer-events-none
      "
      >
        <div
          className="
          relative mx-auto
          flex min-h-[65px] max-w-[1400px]
          items-center justify-between gap-3

          rounded-full
          border border-accent/20
          bg-bg-light/90

          px-4 py-2 sm:px-7
          backdrop-blur-[20px]

          shadow-[0_5px_25px_rgba(0,0,0,0.06)]

          pointer-events-auto
        "
        >
          <span
            className="
            hidden xl:inline-flex
            font-mono text-[0.65rem]
            tracking-wider text-text-muted
          "
          >
            PERSONAL ENGINEERING ARCHIVE
          </span>

          <Link
            to="/"
            aria-label="Return to homepage"
            className={`
              rounded-sm font-serif
              text-[0.90rem] sm:text-[1.2rem]
              font-extrabold tracking-wide
              text-text-dark
              hover:text-accent-burgundy
              ${focusClass}
            `}
          >
            {portfolio.name.toUpperCase()}
          </Link>

          <div
            className="
            flex shrink-0 items-center
            gap-2 sm:gap-3
          "
          >
            <a
              href={portfolio.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className={`
                hidden sm:grid h-10 w-10
                place-items-center rounded-full
                border border-accent/20 bg-bg-card
                text-text-dark hover:border-accent
                ${focusClass}
              `}
            >
              <FaGithub size={18} />
            </a>

            <ThemeSwitcher />

            <Link to="/" className={primaryButton}>
              <FaArrowLeft size={11} aria-hidden="true" />
              HOME
            </Link>
          </div>
        </div>
      </header>

      <main
        className="
        mx-auto max-w-[1400px]
        px-[4vw] pt-7 sm:pt-10 pb-12
      "
      >
        {/* =================================================
            ARCHIVE HERO
            ================================================= */}

        <div
          className="
          relative isolate overflow-hidden
          rounded-[28px]
          border border-accent/20
          bg-panel-light
        "
        >
          {/* Reuse homepage neural network */}

          <NeuralBackground />

          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute inset-0
            "
            style={{
              background: `
                radial-gradient(
                  ellipse at top right,
                  rgb(var(--accent-rgb) / 0.13),
                  transparent 55%
                )
              `,
            }}
          />

          <div
            className="
            relative z-10
            px-5 py-7 sm:px-10 sm:py-10
          "
          >
            <p
              className="
              font-mono text-[0.66rem]
              sm:text-[0.75rem]
              font-bold tracking-[0.22em]
              text-accent-burgundy
            "
            >
              COLLECT / BUILD / EVOLVE
            </p>

            <h1
              className="
              mt-3 font-serif
              text-[clamp(2.8rem,10vw,8.5rem)]
              font-[900] tracking-[-0.055em]
              leading-[0.95] text-text-dark
            "
            >
              ARCHIVE
              <span className="text-accent">.</span>
            </h1>

            <p
              className="
              mt-3 font-serif italic
              text-[clamp(1.35rem,3vw,2.5rem)]
              tracking-tight text-accent-burgundy
            "
            >
              Every milestone tells a story.
            </p>

            <div
              className="
              mt-5 border-t border-text-dark/20 pt-5
            "
            >
              <p
                className="
                max-w-[650px] text-[0.88rem]
                leading-relaxed text-text-muted
              "
              >
                A collection of intelligent applications, software projects,
                competitions and learning milestones from my engineering
                journey.
              </p>
            </div>

            {/* Archive summary */}

            <div
              className="
              mt-7 grid grid-cols-2
              lg:grid-cols-4 gap-3
            "
            >
              {summary.map((stat) => {
                const Icon = stat.icon;

                return (
                  <div
                    key={stat.label}
                    className="
                      min-w-0 rounded-2xl
                      border border-accent/20
                      bg-bg-card/80
                      backdrop-blur-sm
                      p-4 sm:p-5
                    "
                  >
                    <div
                      className="
                      flex items-center justify-between
                      gap-2
                    "
                    >
                      <p
                        className="
                        font-serif text-[2rem]
                        sm:text-[2.7rem]
                        font-extrabold leading-none
                        text-text-dark
                      "
                      >
                        {String(stat.value).padStart(2, "0")}
                      </p>

                      <Icon
                        size={20}
                        className="text-accent-text"
                        aria-hidden="true"
                      />
                    </div>

                    <p
                      className="
                      mt-3 font-mono text-[0.58rem]
                      sm:text-[0.66rem]
                      tracking-wide text-text-muted
                    "
                    >
                      {stat.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* =================================================
            GLOBAL SEARCH & ARCHIVE FILTERS
            ================================================= */}

        <div
          className="
          mt-7 rounded-[22px]
          border border-accent/20
          bg-bg-card p-4 sm:p-5
        "
        >
          <div
            className="
            flex flex-col lg:flex-row
            lg:items-center gap-4
          "
          >
            {/* Global search */}

            <div className="relative flex-1">
              <FaSearch
                size={15}
                aria-hidden="true"
                className="
                  absolute left-4 top-1/2
                  -translate-y-1/2 text-accent-text
                "
              />

              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                aria-label="Search complete archive"
                placeholder="Search projects, skills, credentials..."
                className="
                  w-full rounded-xl
                  border border-accent/20
                  bg-panel-light

                  py-3.5 pl-11 pr-4
                  text-[0.8rem]
                  text-text-dark

                  placeholder:text-text-muted

                  outline-none focus:border-accent
                  focus:ring-1 focus:ring-accent
                  transition-colors
                "
              />
            </div>

            {search && (
              <button
                type="button"
                onClick={resetFilters}
                className={secondaryButton}
              >
                CLEAR SEARCH
              </button>
            )}
          </div>

          {/* Main navigation filters */}

          <div
            role="group"
            aria-label="Archive collections"
            className="
              mt-4 flex flex-wrap gap-2
              border-t border-accent/15 pt-4
            "
          >
            {archiveFilters.map((item) => (
              <button
                key={item.key}
                type="button"
                aria-pressed={filter === item.key}
                onClick={() => changeFilter(item.key)}
                className={`
                  inline-flex items-center gap-2
                  rounded-full border px-4 py-2.5
                  font-mono text-[0.68rem]
                  font-bold transition-colors
                  ${focusClass}
                  ${
                    filter === item.key
                      ? "bg-primary-button text-primary-button-ink border-primary-button"
                      : "bg-bg-card text-text-dark border-accent/20 hover:border-accent"
                  }
                `}
              >
                {item.label}

                <span className="text-[0.58rem] opacity-70">{item.count}</span>
              </button>
            ))}
          </div>

          <p
            role="status"
            className="
              mt-4 font-mono text-[0.65rem]
              text-text-muted
            "
          >
            Showing {visibleCount} of {totalItems} archive entries
          </p>
        </div>

        {/* =================================================
            PROJECT COLLECTION
            ================================================= */}

        {show("projects", filteredProjects.length) && (
          <section id="archive-projects" className="mt-10 scroll-mt-28">
            <ArchiveSectionHeading
              number="01"
              title="Project collection."
              description="Software systems, AI applications and engineering experiments."
              count={filteredProjects.length}
            />

            <div className="mt-5">
              <CategoryFilters
                options={projectCategories}
                selected={projectFilter}
                onChange={setProjectFilter}
                label="Filter project categories"
              />
            </div>

            {filteredProjects.length > 0 ? (
              <div
                className="
                mt-5 grid gap-5
                sm:grid-cols-2 xl:grid-cols-3
              "
              >
                {filteredProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            ) : (
              <EmptyState title="No matching projects" onReset={resetFilters} />
            )}
          </section>
        )}

        {/* =================================================
            HACKATHONS & COMPETITIONS
            ================================================= */}

        {show("hackathons", filteredHackathons.length) && (
          <section id="archive-hacks" className="mt-14 scroll-mt-28">
            <ArchiveSectionHeading
              number="02"
              title="Competitions & hackathons."
              description="Innovation, collaboration and technical problem-solving."
              count={filteredHackathons.length}
            />

            {filteredHackathons.length > 0 ? (
              <div
                className="
                mt-5 grid gap-5 lg:grid-cols-2
              "
              >
                {filteredHackathons.map((event) => (
                  <CompetitionCard key={event.id} event={event} />
                ))}
              </div>
            ) : (
              <EmptyState
                title="No matching competitions"
                onReset={resetFilters}
              />
            )}
          </section>
        )}

        {/* =================================================
            COMPETITIVE PROGRAMMING
            ================================================= */}

        {show("achievements", filteredAchievements.length) && (
          <section id="archive-achievements" className="mt-14 scroll-mt-28">
            <ArchiveSectionHeading
              number="03"
              title="Coding achievements."
              description="Competitive programming, consistency and algorithmic problem-solving."
              count={filteredAchievements.length}
            />

            {filteredAchievements.length > 0 ? (
              <div
                className="
                mt-5 grid gap-4
                sm:grid-cols-2 xl:grid-cols-4
              "
              >
                {filteredAchievements.map((achievement) => (
                  <AchievementCard
                    key={achievement.id}
                    achievement={achievement}
                  />
                ))}
              </div>
            ) : (
              <EmptyState
                title="No matching achievements"
                onReset={resetFilters}
              />
            )}

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={portfolio.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className={primaryButton}
              >
                <FaCode size={14} aria-hidden="true" />
                LEETCODE PROFILE ↗
              </a>

              <a
                href={portfolio.hackerrank}
                target="_blank"
                rel="noopener noreferrer"
                className={secondaryButton}
              >
                <FaStar size={13} aria-hidden="true" />
                HACKERRANK PROFILE ↗
              </a>
            </div>
          </section>
        )}

        {/* =================================================
            CERTIFICATE COLLECTION
            ================================================= */}

        {show("certifications", filteredCertifications.length) && (
          <section id="archive-certs" className="mt-14 scroll-mt-28">
            <ArchiveSectionHeading
              number="04"
              title="Credentials & learning."
              description="Course completion credentials, technical knowledge and continuous learning."
              count={filteredCertifications.length}
            />

            <div className="mt-5">
              <CategoryFilters
                options={certificateCategories}
                selected={certificateFilter}
                onChange={setCertificateFilter}
                label="Filter credential categories"
              />
            </div>

            {filteredCertifications.length > 0 ? (
              <div
                className="
                mt-5 grid gap-5
                sm:grid-cols-2 xl:grid-cols-4
              "
              >
                {filteredCertifications.map((certificate) => (
                  <CertificateCard
                    key={certificate.id}
                    certificate={certificate}
                    onPreview={setPreview}
                  />
                ))}
              </div>
            ) : (
              <EmptyState
                title="No matching credentials"
                onReset={resetFilters}
              />
            )}
          </section>
        )}

        {/* =================================================
            GLOBAL EMPTY STATE
            ================================================= */}

        {filter === "all" && visibleCount === 0 && (
          <EmptyState
            title="No matching archive entries"
            onReset={resetFilters}
          />
        )}

        {/* =================================================
            ARCHIVE FOOTER
            ================================================= */}

        <footer
          className="
          mt-14 border-t border-accent/25 pt-8
        "
        >
          <div
            className="
            flex flex-col sm:flex-row
            items-center justify-between gap-5
          "
          >
            <div className="text-center sm:text-left">
              <p
                className="
                font-serif text-xl font-extrabold
                text-text-dark
              "
              >
                {portfolio.name}
              </p>

              <p
                className="
                mt-2 font-mono text-[0.65rem]
                text-text-muted
              "
              >
                CURIOSITY / CODE / CREATION
              </p>
            </div>

            <div
              className="
              flex flex-wrap justify-center gap-3
            "
            >
              <a
                href={portfolio.github}
                target="_blank"
                rel="noopener noreferrer"
                className={secondaryButton}
              >
                <FaGithub size={14} aria-hidden="true" />
                GITHUB ↗
              </a>

              <Link to="/" className={primaryButton}>
                <FaArrowLeft size={12} aria-hidden="true" />
                BACK TO PORTFOLIO
              </Link>
            </div>
          </div>

          <div
            className="
            mt-8 text-center
            font-mono text-[0.62rem]
            tracking-wider text-text-muted
          "
          >
            BUILDING WHAT MATTERS.
          </div>
        </footer>
      </main>

      {/* =================================================
          CERTIFICATE PREVIEW MODAL
          ================================================= */}

      {preview && (
        <CertificateViewer
          document={preview}
          onClose={() => setPreview(null)}
        />
      )}
    </div>
  );
}
