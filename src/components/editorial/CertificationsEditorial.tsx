import { useEffect, useRef, useState } from "react";

import { Link } from "react-router-dom";

import { gsap, isReducedMotion } from "@/lib/gsap";

import { portfolio } from "@/data/portfolio";

import { useAppReady, useScrollRefresh } from "@/context/LenisContext";

import { SiGooglecloud } from "react-icons/si";

import {
  HiOutlineAcademicCap,
  HiOutlineCalendarDays,
  HiOutlineDocumentText,
  HiOutlineArrowUpRight,
  HiOutlineBuildingOffice2,
  HiOutlineSquare3Stack3D,
  HiOutlineClipboardDocument,
  HiOutlineCheck,
  HiOutlineArrowRight,
} from "react-icons/hi2";

// =====================================================
// TYPES & CONFIGURATION
// =====================================================

type Certificate = (typeof portfolio.certifications)[number];

const CERT_MAIN = 6;

const certificates = portfolio.certifications;

const categories = [
  "All",
  ...Array.from(new Set(certificates.map((certificate) => certificate.group))),
];

const issuerCount = new Set(
  certificates.map((certificate) => certificate.issuer),
).size;

const categoryCount = new Set(
  certificates.map((certificate) => certificate.group),
).size;

const focusClass = `
  focus-visible:outline-none
  focus-visible:ring-2
  focus-visible:ring-accent-text
`;

const summary = [
  {
    value: certificates.length,
    label: "COURSE CREDENTIALS",
    icon: HiOutlineAcademicCap,
  },
  {
    value: issuerCount,
    label: "ISSUING ORGANIZATIONS",
    icon: HiOutlineBuildingOffice2,
  },
  {
    value: categoryCount,
    label: "LEARNING AREAS",
    icon: HiOutlineSquare3Stack3D,
  },
];

// =====================================================
// ACCESSIBLE ISSUER IDENTITY
// =====================================================

function IssuerLogo({ issuer }: { issuer: string }) {
  const normalized = issuer.toLowerCase();

  if (normalized === "ibm") {
    return (
      <div
        aria-hidden="true"
        className="
          grid h-14 w-14
          shrink-0 place-items-center

          rounded-2xl

          bg-[#0F62FE] text-white
        "
      >
        <span className="font-sans text-[1.15rem] font-black tracking-tight">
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
          grid h-14 w-14
          shrink-0 place-items-center

          rounded-2xl
          border border-black/10

          bg-white text-[#4285F4]
        "
      >
        <SiGooglecloud size={33} aria-hidden="true" focusable="false" />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="
        grid h-14 w-14
        shrink-0 place-items-center

        rounded-2xl

        bg-bg-dark text-accent
      "
    >
      <HiOutlineAcademicCap size={29} aria-hidden="true" focusable="false" />
    </div>
  );
}

// =====================================================
// CREDENTIAL ID COPY BUTTON
// =====================================================

function CredentialId({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);

  const [failed, setFailed] = useState(false);

  const timeoutRef = useRef<number | null>(null);

  const mountedRef = useRef(false);

  const copyingRef = useRef(false);

  useEffect(() => {
    mountedRef.current = true;

    return () => {
      mountedRef.current = false;

      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const copyCredential = async () => {
    if (copyingRef.current) return;

    copyingRef.current = true;

    setFailed(false);
    setCopied(false);

    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);

      timeoutRef.current = null;
    }

    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard unavailable");
      }

      await navigator.clipboard.writeText(value);

      if (!mountedRef.current) return;

      setCopied(true);

      timeoutRef.current = window.setTimeout(() => {
        setCopied(false);

        timeoutRef.current = null;
      }, 1800);
    } catch {
      if (!mountedRef.current) return;

      setCopied(false);

      setFailed(true);
    } finally {
      copyingRef.current = false;
    }
  };

  return (
    <div
      className="
        rounded-xl

        border border-accent/15
        bg-panel-light

        px-3 py-2.5
      "
    >
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          {/* Improved caption contrast */}

          <p
            className="
              panel-caption

              font-mono text-[0.65rem]

              tracking-[0.12em]
            "
            style={{
              color: "var(--text-dark)",
            }}
          >
            CREDENTIAL ID
          </p>

          <p
            className="
              mt-1 break-all select-text

              font-mono text-[0.72rem]

              font-bold tracking-wider

              text-text-dark
            "
          >
            {value}
          </p>
        </div>

        {/* Accessible clipboard button */}

        <button
          type="button"
          onClick={copyCredential}
          aria-label={copied ? "Credential ID copied" : "Copy credential ID"}
          title={copied ? "Copied" : "Copy credential ID"}
          className={`
            grid h-11 w-11
            shrink-0 place-items-center

            rounded-lg

            text-accent-text

            hover:bg-accent/10

            transition-colors
            motion-reduce:transition-none

            ${focusClass}
          `}
        >
          {copied ? (
            <HiOutlineCheck size={18} aria-hidden="true" focusable="false" />
          ) : (
            <HiOutlineClipboardDocument
              size={18}
              aria-hidden="true"
              focusable="false"
            />
          )}
        </button>
      </div>

      {/* Clipboard feedback */}

      <span
        role="status"
        aria-atomic="true"
        className={failed ? "mt-2 block text-xs text-text-dark" : "sr-only"}
      >
        {failed
          ? "Unable to copy. Select the ID manually."
          : copied
            ? "Credential ID copied."
            : ""}
      </span>
    </div>
  );
}

// =====================================================
// CERTIFICATE CARD
// =====================================================

function CertificateCard({ certificate }: { certificate: Certificate }) {
  const [imageFailed, setImageFailed] = useState(false);

  const documentUrl = certificate.pdf || certificate.image || "";

  return (
    <article
      className="
        cert-card group relative

        flex h-full min-w-0 flex-col

        overflow-hidden

        rounded-[24px]

        border border-accent/20
        bg-bg-card

        p-5 sm:p-6

        transition-[border-color,box-shadow]

        motion-reduce:transition-none

        hover:border-accent/60
        hover:shadow-[0_12px_35px_rgba(0,0,0,0.07)]
      "
    >
      {/* =========================================
          ISSUER & CATEGORY
          ========================================= */}

      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <IssuerLogo issuer={certificate.issuer} />

          <div className="min-w-0">
            <p
              className="
                text-[0.92rem]

                font-bold text-text-dark
              "
            >
              {certificate.issuer}
            </p>

            {certificate.platform && (
              <p
                className="
                  mt-1 font-mono

                  text-[0.65rem]

                  text-text-muted
                "
              >
                via {certificate.platform}
              </p>
            )}
          </div>
        </div>

        <span
          className="
            shrink-0 rounded-full

            border border-accent/20
            bg-panel-light

            px-2.5 py-1

            font-mono text-[0.62rem]

            font-bold text-accent-text
          "
        >
          {certificate.year}
        </span>
      </div>

      {/* =========================================
          COURSE INFORMATION
          ========================================= */}

      <p
        className="
          mt-6 font-mono

          text-[0.62rem]

          font-bold tracking-[0.12em]

          text-accent-burgundy
        "
      >
        {certificate.category.toUpperCase()}
      </p>

      <h3
        className="
          mt-2 font-serif

          text-[clamp(1.15rem,2vw,1.45rem)]

          font-extrabold

          leading-snug tracking-tight

          text-text-dark
        "
      >
        {certificate.name}
      </h3>

      {/* Completion date */}

      {certificate.date && (
        <div
          className="
            mt-3 flex items-center gap-2

            font-mono text-[0.68rem]

            text-text-muted
          "
        >
          <HiOutlineCalendarDays
            size={16}
            className="shrink-0 text-accent-text"
            aria-hidden="true"
            focusable="false"
          />

          {certificate.date}
        </div>
      )}

      {/* =========================================
          OPTIONAL CERTIFICATE IMAGE
          ========================================= */}

      {certificate.image && !imageFailed && (
        <a
          href={certificate.image}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Preview ${certificate.name}`}
          className={`
            mt-5 block

            overflow-hidden rounded-xl

            border border-accent/15
            bg-panel-light

            ${focusClass}
          `}
        >
          <img
            src={certificate.image}
            alt={`${certificate.name} certificate`}
            loading="lazy"
            decoding="async"
            onError={() => setImageFailed(true)}
            className="
              aspect-[16/10] w-full

              object-contain
            "
          />
        </a>
      )}

      {/* =========================================
          COURSE SKILLS
          ========================================= */}

      {certificate.skills.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-2">
          {certificate.skills.map((skill) => (
            <span
              key={skill}
              className="
                rounded-md

                border border-accent/15

                bg-accent/5

                px-2.5 py-1.5

                font-mono text-[0.65rem]

                text-text-dark
              "
            >
              {skill}
            </span>
          ))}
        </div>
      )}

      {/* =========================================
          CREDENTIAL INFORMATION
          ========================================= */}

      <div className="mt-auto pt-6">
        {certificate.credentialId && (
          <CredentialId value={certificate.credentialId} />
        )}

        {/* Document and verification actions */}

        <div
          className="
            mt-4 grid grid-cols-1

            min-[420px]:grid-cols-2

            gap-2
          "
        >
          {documentUrl && (
            <a
              href={documentUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View certificate for ${certificate.name}`}
              className={`
                inline-flex min-h-[44px]

                items-center justify-center gap-2

                rounded-full

                bg-primary-button
                text-primary-button-ink

                px-3 py-3

                text-[0.72rem] font-bold

                hover:bg-primary-hover

                transition-colors
                motion-reduce:transition-none

                ${focusClass}
              `}
            >
              <HiOutlineDocumentText
                size={16}
                className="shrink-0"
                aria-hidden="true"
                focusable="false"
              />
              View Certificate
            </a>
          )}

          {certificate.credentialUrl && (
            <a
              href={certificate.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Verify ${certificate.name} credential`}
              className={`
                inline-flex min-h-[44px]

                items-center justify-center gap-2

                rounded-full

                border border-accent/35

                px-3 py-3

                text-[0.72rem] font-bold

                text-text-dark

                hover:bg-accent/10

                transition-colors
                motion-reduce:transition-none

                ${focusClass}
              `}
            >
              Verify Credential
              <HiOutlineArrowUpRight
                size={14}
                className="shrink-0"
                aria-hidden="true"
                focusable="false"
              />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

// =====================================================
// MAIN CERTIFICATIONS SECTION
// =====================================================

export function CertificationsEditorial() {
  const sectionRef = useRef<HTMLElement>(null);

  const ready = useAppReady();

  const [category, setCategory] = useState("All");

  // Synchronize scroll dimensions when
  // category filtering changes section height.

  useScrollRefresh([category]);

  // ===================================================
  // FILTERED CERTIFICATES
  // ===================================================

  const filteredCertificates = certificates.filter(
    (certificate) => category === "All" || certificate.group === category,
  );

  const visibleCertificates = filteredCertificates.slice(0, CERT_MAIN);

  const hasMore = filteredCertificates.length > visibleCertificates.length;

  const getCategoryCount = (group: string) =>
    group === "All"
      ? certificates.length
      : certificates.filter((certificate) => certificate.group === group)
          .length;

  // ===================================================
  // OPTIMIZED CERTIFICATE ENTRANCE ANIMATION
  //
  // One IntersectionObserver for all cards.
  // No individual ScrollTrigger registration.
  // Content remains visible before animation.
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

    const cards = root.querySelectorAll<HTMLElement>("[data-cert-motion]");

    if (!cards.length) return;

    const ctx = gsap.context(() => {}, root);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleCards: HTMLElement[] = [];

        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const card = entry.target as HTMLElement;

          observer.unobserve(card);

          visibleCards.push(card);
        });

        if (!visibleCards.length || isReducedMotion()) {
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

              stagger: 0.04,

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
  }, [ready, category]);

  if (!certificates.length) return null;

  // ===================================================
  // SECTION RENDERING
  // ===================================================

  return (
    <section
      ref={sectionRef}
      id="certifications"
      className="
        relative isolate overflow-hidden

        border-t border-accent/15

        bg-bg-light

        text-text-dark
      "
    >
      {/* =========================================
          THEME-AWARE AMBIENT BACKGROUND
          ========================================= */}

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
              rgb(var(--accent-rgb) / 0.09),
              transparent 45%
            ),
            radial-gradient(
              ellipse at bottom left,
              rgb(var(--accent-rgb) / 0.05),
              transparent 40%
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
        {/* =======================================
            SECTION HEADER
            ======================================= */}

        <div
          className="
            mb-8 flex flex-wrap

            items-end justify-between gap-5

            border-b border-text-dark/20

            pb-6
          "
        >
          <div>
            <p
              className="
                font-mono text-[0.72rem]

                font-bold tracking-[0.16em]

                text-accent-burgundy
              "
            >
              06 / CERTIFICATIONS & LEARNING
            </p>

            <h2
              className="
                mt-3 font-serif

                text-[clamp(2.1rem,5vw,4rem)]

                font-extrabold

                leading-tight tracking-tight

                text-text-dark
              "
            >
              Always a{" "}
              <span className="italic text-accent-burgundy">student.</span>
            </h2>

            <p
              className="
                mt-3 max-w-[600px]

                text-[0.9rem]

                leading-relaxed

                text-text-muted
              "
            >
              Learning beyond the curriculum.
            </p>
          </div>

          <Link
            to="/archive#certifications"
            className={`
              inline-flex min-h-[44px]

              items-center gap-2

              rounded-full

              border border-accent/30

              bg-bg-card

              px-5 py-2.5

              font-mono text-[0.68rem]

              font-bold text-text-dark

              hover:bg-accent/10

              transition-colors
              motion-reduce:transition-none

              ${focusClass}
            `}
          >
            ALL CREDENTIALS
            <HiOutlineArrowRight
              size={15}
              aria-hidden="true"
              focusable="false"
            />
          </Link>
        </div>

        {/* =======================================
            LEARNING SUMMARY
            ======================================= */}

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
                data-cert-motion
                className="
                  flex min-w-0 items-center gap-4

                  rounded-2xl

                  border border-accent/20

                  bg-bg-card/80

                  p-4 sm:p-5

                  sm:backdrop-blur-sm
                "
              >
                <div
                  aria-hidden="true"
                  className="
                    grid h-12 w-12

                    shrink-0 place-items-center

                    rounded-xl

                    bg-accent/10 text-accent-text
                  "
                >
                  <Icon size={24} aria-hidden="true" focusable="false" />
                </div>

                <div className="min-w-0">
                  <p
                    className="
                      font-serif

                      text-[clamp(1.6rem,3vw,2.5rem)]

                      font-extrabold

                      leading-none tracking-tight

                      text-text-dark
                    "
                  >
                    {String(item.value).padStart(2, "0")}
                  </p>

                  <p
                    className="
                      mt-2 font-mono

                      text-[0.65rem]

                      font-bold tracking-wide

                      text-text-dark
                    "
                  >
                    {item.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* =======================================
            CATEGORY FILTERS
            ======================================= */}

        <div className="mt-10">
          <div
            className="
              mb-5 flex flex-wrap

              items-center justify-between gap-4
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
                CREDENTIAL COLLECTION
              </h3>
            </div>

            <div
              role="group"
              aria-label="Filter certificates"
              className="
                flex flex-wrap items-center gap-1.5

                rounded-2xl sm:rounded-full

                border border-accent/20

                bg-bg-card p-1
              "
            >
              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={category === item}
                  onClick={() => setCategory(item)}
                  className={`
                    inline-flex min-h-[36px]

                    items-center gap-1.5

                    rounded-full

                    px-3.5 py-2

                    text-[0.72rem] font-bold

                    transition-colors
                    motion-reduce:transition-none

                    ${focusClass}

                    ${
                      category === item
                        ? "bg-primary-button text-primary-button-ink"
                        : "text-text-muted hover:bg-accent/10 hover:text-text-dark"
                    }
                  `}
                >
                  {item}

                  <span className="text-[0.65rem]">
                    {getCategoryCount(item)}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Filter result count */}

          <p
            role="status"
            aria-atomic="true"
            className="
              mb-5 font-mono

              text-[0.66rem]

              text-text-muted
            "
          >
            Showing {visibleCertificates.length} of{" "}
            {filteredCertificates.length} matching credentials
          </p>

          {/* =====================================
              CERTIFICATE GRID
              ===================================== */}

          <div
            className="
              grid auto-rows-fr

              gap-4 sm:grid-cols-2
            "
          >
            {visibleCertificates.map((certificate) => (
              <div
                key={certificate.id}
                data-cert-motion
                className="h-full min-w-0"
              >
                <CertificateCard certificate={certificate} />
              </div>
            ))}
          </div>

          {/* =====================================
              EMPTY FILTER STATE
              ===================================== */}

          {!visibleCertificates.length && (
            <div
              className="
                rounded-2xl

                border border-accent/20

                bg-bg-card

                p-10 text-center
              "
            >
              <HiOutlineAcademicCap
                size={38}
                className="mx-auto text-accent-text"
                aria-hidden="true"
                focusable="false"
              />

              <p className="mt-4 text-sm text-text-muted">
                No credentials in this category yet.
              </p>

              <button
                type="button"
                onClick={() => setCategory("All")}
                className={`
                  mt-4 min-h-[44px]

                  rounded-full

                  bg-primary-button

                  text-primary-button-ink

                  px-5 py-2

                  text-xs font-bold

                  hover:bg-primary-hover

                  transition-colors
                  motion-reduce:transition-none

                  ${focusClass}
                `}
              >
                View All Credentials
              </button>
            </div>
          )}

          {/* =====================================
              COMPLETE CERTIFICATE ARCHIVE
              ===================================== */}

          {hasMore && (
            <div className="mt-8 flex justify-center">
              <Link
                to="/archive#certifications"
                className={`
                  inline-flex min-h-[44px]

                  items-center gap-2

                  rounded-full

                  bg-primary-button

                  text-primary-button-ink

                  px-6 py-3

                  text-[0.76rem] font-bold

                  hover:bg-primary-hover

                  transition-colors
                  motion-reduce:transition-none

                  ${focusClass}
                `}
              >
                Explore All Credentials
                <HiOutlineArrowUpRight
                  size={16}
                  aria-hidden="true"
                  focusable="false"
                />
              </Link>
            </div>
          )}
        </div>

        {/* =======================================
            CONTINUOUS LEARNING FOOTER
            ======================================= */}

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
            LEARN · APPLY · EVOLVE
          </span>

          <span aria-hidden="true" className="h-px flex-1 bg-accent/20" />
        </div>
      </div>
    </section>
  );
}
