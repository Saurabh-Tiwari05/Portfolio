import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";

import { useTheme } from "@/context/ThemeContext";
import { useLenisInstance } from "@/context/LenisContext";

import { useMagnetic } from "@/components/editorial/useMagnetic";
import { portfolio } from "@/data/portfolio";
import { VisitorCounter } from "@/components/VisitorCounter";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaMapMarkerAlt,
  FaCode,
  FaArrowUp,
  FaCheck,
  FaCopy,
  FaPaperPlane,
} from "react-icons/fa";
import { PrivacyNotice } from "@/components/PrivacyNotice";
import { SiLeetcode, SiHackerrank } from "react-icons/si";

// =====================================================
// SHARED ACCESSIBILITY & FORM STYLES
// =====================================================

const FOCUS_CLASS = `
  focus-visible:outline-none
  focus-visible:ring-2
  focus-visible:ring-accent
  focus-visible:ring-offset-2
  focus-visible:ring-offset-bg-dark
`;

const TRANSITION_CLASS = `
  transition-colors
  motion-reduce:transition-none
`;

const INPUT_CLASS = `
  w-full min-w-0

  rounded-xl

  border border-[rgb(var(--accent-rgb)/0.18)]

  bg-bg-dark

  px-3.5 py-3

  font-sans text-base sm:text-[0.9rem]

  text-text-light
  placeholder:text-text-light-dim

  focus:border-accent
  focus:outline-none
  focus:ring-2
  focus:ring-accent/30

  disabled:cursor-not-allowed
  disabled:opacity-70

  transition-colors
  motion-reduce:transition-none
`;

const LABEL_CLASS = `
  font-mono text-[0.68rem]

  tracking-[0.08em]

  text-text-light-muted
`;

// =====================================================
// CONTACT FORM CONFIGURATION
// =====================================================

const CONTACT_ENDPOINT = `https://formsubmit.co/ajax/${portfolio.email}`;

const REQUEST_TIMEOUT = 15000;

// =====================================================
// SOCIAL PROFILES
// =====================================================

const socialProfiles = [
  {
    name: "GitHub",
    label: "Source code & projects",
    url: portfolio.github,
    icon: FaGithub,
  },

  {
    name: "LinkedIn",
    label: "Professional profile",
    url: portfolio.linkedin,
    icon: FaLinkedin,
  },

  {
    name: "LeetCode",
    label: "Competitive programming",
    url: portfolio.leetcode,
    icon: SiLeetcode,
  },

  {
    name: "HackerRank",
    label: "Problem solving",
    url: portfolio.hackerrank,
    icon: SiHackerrank,
  },
].filter((social) => Boolean(social.url));

// =====================================================
// ACCESSIBLE CLIPBOARD COPY BUTTON
// =====================================================

function CopyBtn({ text }: { text: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const mountedRef = useRef(false);

  const copyingRef = useRef(false);

  useEffect(() => {
    mountedRef.current = true;

    return () => {
      mountedRef.current = false;

      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    if (copyingRef.current) return;

    copyingRef.current = true;

    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);

      timerRef.current = null;
    }

    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard unavailable");
      }

      await navigator.clipboard.writeText(text);

      if (!mountedRef.current) return;

      setStatus("copied");
    } catch {
      if (!mountedRef.current) return;

      setStatus("failed");
    } finally {
      copyingRef.current = false;

      if (mountedRef.current) {
        timerRef.current = setTimeout(() => {
          setStatus("idle");

          timerRef.current = null;
        }, 2000);
      }
    }
  };

  return (
    <div className="shrink-0">
      <button
        type="button"
        onClick={handleCopy}
        aria-label="Copy email address"
        className={`
          inline-flex min-h-[44px]

          shrink-0 items-center
          justify-center gap-1.5

          rounded-full

          border border-accent/25

          bg-accent/10

          px-3 py-2

          font-mono text-[0.66rem]

          font-bold tracking-wide

          text-accent

          hover:bg-accent/20

          ${FOCUS_CLASS}

          ${TRANSITION_CLASS}
        `}
      >
        {status === "copied" ? (
          <FaCheck size={11} aria-hidden="true" focusable="false" />
        ) : (
          <FaCopy size={11} aria-hidden="true" focusable="false" />
        )}

        <span aria-hidden="true">
          {status === "copied"
            ? "Copied"
            : status === "failed"
              ? "Failed"
              : "Copy"}
        </span>
      </button>

      {/* Accessible clipboard status */}

      <span role="status" aria-atomic="true" className="sr-only">
        {status === "copied"
          ? "Email address copied to clipboard."
          : status === "failed"
            ? "Unable to copy. Select the email address manually."
            : ""}
      </span>
    </div>
  );
}

// =====================================================
// CONTACT PROFILE WITH IMAGE FALLBACK
// =====================================================

function ContactProfile() {
  const { profileImage } = useTheme();

  const [failedImages, setFailedImages] = useState<string[]>([]);

  const activeImage = [profileImage, portfolio.profileImage].find(
    (image): image is string =>
      typeof image === "string" &&
      image.length > 0 &&
      !failedImages.includes(image),
  );

  const initials = portfolio.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");

  return (
    <div
      className="
        relative overflow-hidden

        rounded-[20px]

        border border-accent/20

        bg-bg-dark-card

        p-5 sm:p-6
      "
    >
      {/* Ambient decoration */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none

          absolute -right-20 -top-20

          h-56 w-56 rounded-full

          bg-[radial-gradient(circle_at_center,rgb(var(--accent-rgb)/0.12),transparent_70%)]
        "
      />

      <div className="relative flex gap-4 sm:gap-5">
        {/* =====================================
            PROFILE IMAGE
            ===================================== */}

        <div
          className="
            relative grid

            h-[88px] w-[88px]

            shrink-0 place-items-center

            overflow-hidden rounded-2xl

            border border-accent/30

            bg-bg-dark

            sm:h-[104px] sm:w-[104px]
          "
        >
          <span
            aria-hidden="true"
            className="
              font-serif text-3xl

              font-extrabold text-accent
            "
          >
            {initials}
          </span>

          {activeImage && (
            <img
              key={activeImage}
              src={activeImage}
              alt={`Portrait of ${portfolio.name}`}
              loading="lazy"
              decoding="async"
              draggable={false}
              onError={() =>
                setFailedImages((previous) =>
                  previous.includes(activeImage)
                    ? previous
                    : [...previous, activeImage],
                )
              }
              className="
                absolute inset-0

                h-full w-full

                object-cover object-top
              "
            />
          )}
        </div>

        {/* =====================================
            PROFILE INFORMATION
            ===================================== */}

        <div className="min-w-0">
          <p
            className="
              font-mono text-[0.62rem]

              leading-relaxed

              tracking-[0.10em]

              text-accent
            "
          >
            {portfolio.role.toUpperCase()}
          </p>

          <h3
            className="
              mt-2 font-serif

              text-[1.45rem]

              font-extrabold leading-tight

              text-text-light
            "
          >
            {portfolio.name}
          </h3>

          <p
            className="
              mt-1 text-[0.80rem]

              leading-relaxed

              text-text-light-muted
            "
          >
            B.Tech CSE · PSIT Kanpur · 2028
          </p>

          <span
            className="
              mt-3 inline-flex

              max-w-full items-center gap-2

              rounded-full

              border border-accent/20

              bg-bg-dark

              px-2.5 py-1

              font-mono text-[0.62rem]

              leading-relaxed

              text-text-light-muted
            "
          >
            <span
              aria-hidden="true"
              className="
                h-1.5 w-1.5 shrink-0

                rounded-full bg-accent
              "
            />
            COMPUTER SCIENCE UNDERGRADUATE
          </span>
        </div>
      </div>

      {/* =======================================
          PERSONAL MOTTO
          ======================================= */}

      <div
        className="
          relative mt-5

          rounded-xl

          border border-accent/15

          bg-bg-dark

          px-4 py-4
        "
      >
        <span
          className="
            font-mono text-[0.60rem]

            tracking-[0.14em]

            text-accent
          "
        >
          ENGINEERING PHILOSOPHY
        </span>

        <p
          className="
            mt-2 font-serif

            text-[1.05rem]

            italic leading-relaxed

            text-text-light-muted
          "
        >
          “{portfolio.motto}”
        </p>
      </div>
    </div>
  );
}

// =====================================================
// MAIN CONTACT COMPONENT
// =====================================================

export function ContactEditorial() {
  const submitRef = useMagnetic<HTMLButtonElement>(10);

  const lenis = useLenisInstance();

  const [sent, setSent] = useState(false);

  const [sending, setSending] = useState(false);

  const [error, setError] = useState<string | null>(null);

  const submittingRef = useRef(false);

  const mountedRef = useRef(false);

  const controllerRef = useRef<AbortController | null>(null);

  const requestTimeoutRef = useRef<number | null>(null);

  // ===================================================
  // REQUEST LIFECYCLE & CLEANUP
  // ===================================================

  useEffect(() => {
    mountedRef.current = true;

    return () => {
      mountedRef.current = false;

      controllerRef.current?.abort();

      controllerRef.current = null;

      if (requestTimeoutRef.current !== null) {
        window.clearTimeout(requestTimeoutRef.current);

        requestTimeoutRef.current = null;
      }

      submittingRef.current = false;
    };
  }, []);

  // ===================================================
  // CONTACT FORM SUBMISSION
  // ===================================================

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Prevent simultaneous requests.

    if (submittingRef.current) return;

    setError(null);

    setSent(false);

    // Capture the form and its data before
    // performing asynchronous operations.

    const form = event.currentTarget;

    const formData = new FormData(form);

    const name = String(formData.get("name") ?? "").trim();

    const email = String(formData.get("email") ?? "").trim();

    const subject =
      String(formData.get("subject") ?? "").trim() || "Portfolio inquiry";

    const message = String(formData.get("message") ?? "").trim();

    const honeypot = String(formData.get("_honey") ?? "").trim();

    // ===============================================
    // BASIC SPAM PROTECTION
    // ===============================================

    if (honeypot) return;

    // ===============================================
    // CLIENT-SIDE FORM VALIDATION
    // ===============================================

    if (!name || !email || !message) {
      setError("Please fill in your name, email and message.");

      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");

      return;
    }

    if (message.length < 10) {
      setError("Your message must contain at least 10 characters.");

      return;
    }

    if (
      name.length > 100 ||
      email.length > 254 ||
      subject.length > 150 ||
      message.length > 3000
    ) {
      setError("One or more fields exceed the allowed character limit.");

      return;
    }

    // ===============================================
    // INITIALIZE REQUEST
    // ===============================================

    submittingRef.current = true;

    setSending(true);

    const controller = new AbortController();

    controllerRef.current = controller;

    const timeout = window.setTimeout(() => {
      controller.abort();
    }, REQUEST_TIMEOUT);

    requestTimeoutRef.current = timeout;

    try {
      // =============================================
      // FORMSUBMIT AJAX REQUEST
      // =============================================

      const response = await fetch(CONTACT_ENDPOINT, {
        method: "POST",

        headers: {
          "Content-Type": "application/json",

          Accept: "application/json",
        },

        signal: controller.signal,

        body: JSON.stringify({
          name,

          email,

          subject,

          message,

          _honey: "",

          _subject: `Portfolio inquiry: ${subject.replace(/[\r\n]+/g, " ")}`,

          _template: "table",

          source: window.location.origin,
        }),
      });

      const data: {
        success?: boolean | string;

        message?: string;
      } = await response.json().catch(() => ({}));

      // Do not update an unmounted component
      // or a superseded request.

      if (!mountedRef.current || controllerRef.current !== controller) {
        return;
      }

      const successful = data.success === true || data.success === "true";

      const responseMessage = String(data.message ?? "");

      // =============================================
      // FIRST-TIME EMAIL ACTIVATION
      // =============================================

      if (/activat|confirm your|confirmation email/i.test(responseMessage)) {
        throw new Error(
          `The contact form is awaiting email activation. Please contact me directly at ${portfolio.email}.`,
        );
      }

      // =============================================
      // CHECK SERVICE RESPONSE
      // =============================================

      if (!response.ok || !successful) {
        throw new Error(
          `The email service could not accept your message. Please try again or email me directly at ${portfolio.email}.`,
        );
      }

      // Reset only after the email service
      // has accepted the submission.

      form.reset();

      setSent(true);
    } catch (err: unknown) {
      if (!mountedRef.current || controllerRef.current !== controller) {
        return;
      }

      if (err instanceof Error && err.name === "AbortError") {
        setError(
          "The request timed out. Delivery could not be confirmed. Please check before retrying, or email me directly.",
        );
      } else if (err instanceof TypeError) {
        setError(
          `Unable to connect to the email service. Check your connection or email me directly at ${portfolio.email}.`,
        );
      } else if (err instanceof Error) {
        setError(err.message);
      } else {
        setError(
          `Something went wrong. Please email me at ${portfolio.email}.`,
        );
      }
    } finally {
      window.clearTimeout(timeout);

      if (controllerRef.current === controller) {
        controllerRef.current = null;

        requestTimeoutRef.current = null;

        submittingRef.current = false;

        if (mountedRef.current) {
          setSending(false);
        }
      }
    }
  };

  // ===================================================
  // BACK TO TOP
  // ===================================================

  const scrollToTop = () => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (lenis) {
      lenis.scrollTo(0, {
        immediate: reducedMotion,

        duration: 1.2,
      });

      return;
    }

    window.scrollTo({
      top: 0,

      left: 0,

      behavior: reducedMotion ? "instant" : "smooth",
    });
  };

  // ===================================================
  // SECTION RENDERING
  // ===================================================

  return (
    <section
      id="contact"
      className="
        relative isolate overflow-hidden

        border-t border-accent/15

        bg-bg-dark

        text-text-light
      "
    >
      {/* =========================================
          EDITORIAL WATERMARK
          ========================================= */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none

          absolute inset-x-0 top-[18px]

          hidden select-none

          justify-center lg:flex
        "
      >
        <span
          className="
            font-serif text-[11rem]

            font-black leading-none

            tracking-[-0.04em]

            text-bg-dark-card opacity-60
          "
        >
          CONTACT
        </span>
      </div>

      {/* Ambient background */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none

          absolute -bottom-40 -left-32

          h-[500px] w-[500px]

          rounded-full

          bg-[radial-gradient(circle_at_center,rgb(var(--plum-rgb)/0.12),transparent_70%)]
        "
      />

      <div
        className="
          relative mx-auto

          max-w-[1400px]

          px-[4vw]

          py-[64px] sm:py-[90px]
        "
      >
        {/* =======================================
            SECTION HEADING
            ======================================= */}

        <div className="text-center">
          <span
            className="
              inline-flex items-center gap-2

              font-mono text-[0.72rem]

              tracking-[0.16em]

              text-accent
            "
          >
            <span
              aria-hidden="true"
              className="
                h-1.5 w-1.5

                rounded-full bg-accent
              "
            />
            07 / GET IN TOUCH
          </span>

          <h2
            className="
              mx-auto mt-4 max-w-[17ch]

              font-serif

              text-[clamp(2.2rem,6vw,4.4rem)]

              font-extrabold

              leading-[1.05]

              tracking-[-0.02em]

              text-text-light
            "
          >
            LET'S BUILD SOMETHING{" "}
            <span className="font-normal italic text-accent">meaningful.</span>
          </h2>

          <p
            className="
              mx-auto mt-5 max-w-[680px]

              text-[0.92rem]

              leading-relaxed

              text-text-light-muted
            "
          >
            Interested in artificial intelligence, machine learning, full-stack
            development, internships or technical collaborations? Let's connect
            and discuss ideas worth building.
          </p>

          <div
            aria-hidden="true"
            className="
              mx-auto mt-7

              h-px w-full max-w-[980px]

              bg-accent/15
            "
          />
        </div>

        {/* =======================================
            MAIN CONTACT LAYOUT
            ======================================= */}

        <div
          className="
            mt-10 grid min-w-0

            gap-6 lg:gap-7

            lg:items-start

            lg:grid-cols-[0.95fr_1.15fr]
          "
        >
          {/* =====================================
              LEFT — PROFILE & CONTACT INFORMATION
              ===================================== */}

          <div className="flex min-w-0 flex-col gap-4">
            <ContactProfile />

            {/* ===================================
                EMAIL ADDRESS
                =================================== */}

            <div
              className="
                group flex min-w-0

                items-center justify-between gap-3

                rounded-xl

                border border-accent/15

                bg-bg-dark-card

                px-4 py-4

                hover:border-accent/35

                transition-colors
                motion-reduce:transition-none
              "
            >
              <span
                aria-hidden="true"
                className="
                  hidden h-10 w-10

                  shrink-0 place-items-center sm:grid

                  rounded-xl

                  bg-bg-dark text-accent
                "
              >
                <FaEnvelope size={16} aria-hidden="true" focusable="false" />
              </span>

              <div className="min-w-0 flex-1">
                <p
                  className="
                    font-mono text-[0.65rem]

                    tracking-[0.12em]

                    text-accent
                  "
                >
                  EMAIL
                </p>

                <a
                  href={`mailto:${portfolio.email}`}
                  className={`
                    mt-1 block break-all

                    select-text rounded-sm

                    text-[0.83rem]

                    font-semibold text-text-light

                    hover:text-accent

                    ${FOCUS_CLASS}
                  `}
                >
                  {portfolio.email}
                </a>

                <p
                  className="
                    mt-1 font-mono

                    text-[0.62rem]

                    text-text-light-muted
                  "
                >
                  Preferred contact method
                </p>
              </div>

              <CopyBtn text={portfolio.email} />
            </div>

            {/* ===================================
                SOCIAL PROFILE CARDS
                =================================== */}

            <div
              className="
                grid grid-cols-1 gap-3

                min-[420px]:grid-cols-2
              "
            >
              {socialProfiles.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`
                      group flex min-w-0

                      items-center gap-3

                      rounded-xl

                      border border-accent/15

                      bg-bg-dark-card

                      px-3.5 py-4

                      hover:border-accent/50

                      ${FOCUS_CLASS}

                      ${TRANSITION_CLASS}
                    `}
                  >
                    {/* Decorative brand icon */}

                    <span
                      aria-hidden="true"
                      className="
                        grid h-9 w-9

                        shrink-0 place-items-center

                        rounded-lg

                        bg-bg-dark text-accent

                        group-hover:bg-bg-dark-card

                        transition-colors
                        motion-reduce:transition-none
                      "
                    >
                      <Icon size={17} aria-hidden="true" focusable="false" />
                    </span>

                    {/* Visible accessible link text */}

                    <span className="min-w-0 flex-1">
                      <span
                        className="
                          block font-mono

                          text-[0.68rem]

                          font-bold tracking-wide

                          text-text-light
                        "
                      >
                        {social.name}
                      </span>

                      <span
                        className="
                          mt-1 block

                          text-[0.66rem]

                          leading-relaxed

                          text-text-light-muted
                        "
                      >
                        {social.label}
                      </span>
                    </span>

                    <span
                      aria-hidden="true"
                      className="
                        shrink-0 text-accent

                        transition-transform

                        group-hover:-translate-y-0.5

                        group-hover:translate-x-0.5

                        motion-reduce:transform-none
                        motion-reduce:transition-none
                      "
                    >
                      ↗
                    </span>
                  </a>
                );
              })}
            </div>

            {/* ===================================
                LOCATION & TIME ZONE
                =================================== */}

            <div
              className="
                flex min-w-0 items-center gap-3

                rounded-xl

                border border-accent/15

                bg-bg-dark-card

                px-4 py-4
              "
            >
              <span
                aria-hidden="true"
                className="
                  grid h-10 w-10

                  shrink-0 place-items-center

                  rounded-xl

                  bg-bg-dark text-accent
                "
              >
                <FaMapMarkerAlt
                  size={17}
                  aria-hidden="true"
                  focusable="false"
                />
              </span>

              <div className="min-w-0">
                <p
                  className="
                    font-mono text-[0.65rem]

                    tracking-[0.12em]

                    text-accent
                  "
                >
                  LOCATION & TIME ZONE
                </p>

                <p
                  className="
                    mt-1 text-[0.83rem]

                    leading-relaxed text-text-light
                  "
                >
                  {portfolio.location}
                </p>

                <p
                  className="
                    mt-1 font-mono

                    text-[0.63rem]

                    text-text-light-muted
                  "
                >
                  IST · UTC+5:30
                </p>
              </div>
            </div>

            {/* ===================================
                PRIMARY CONTACT ACTIONS
                =================================== */}

            <div
              className="
                grid grid-cols-1 gap-3

                sm:grid-cols-2
              "
            >
              <a
                href={`mailto:${portfolio.email}?subject=${encodeURIComponent(
                  "Project Collaboration",
                )}`}
                className={`
                  inline-flex min-h-[44px]

                  items-center justify-center gap-2

                  rounded-full

                  bg-accent text-accent-ink

                  px-5 py-3.5

                  text-center text-[0.83rem]

                  font-bold

                  hover:bg-accent-hover

                  ${FOCUS_CLASS}

                  ${TRANSITION_CLASS}
                `}
              >
                <FaEnvelope size={13} aria-hidden="true" focusable="false" />
                Discuss a project
              </a>

              <a
                href={portfolio.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Connect with me on LinkedIn"
                className={`
                  inline-flex min-h-[44px]

                  items-center justify-center gap-2

                  rounded-full

                  border border-accent/30

                  px-5 py-3.5

                  font-mono text-[0.72rem]

                  font-bold text-text-light-muted

                  hover:bg-accent/10

                  ${FOCUS_CLASS}

                  ${TRANSITION_CLASS}
                `}
              >
                <FaLinkedin size={14} aria-hidden="true" focusable="false" />
                CONNECT
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          {/* =====================================
              RIGHT — CONTACT FORM
              ===================================== */}

          <div className="min-w-0">
            <form
              onSubmit={onSubmit}
              aria-labelledby="contact-form-heading"
              aria-busy={sending}
              className="
                rounded-[20px]

                border border-accent/20

                bg-bg-dark-card

                p-5 sm:p-7

                shadow-[0_16px_40px_rgba(0,0,0,0.22)]
              "
            >
              {/* =================================
                  FORM HEADING
                  ================================= */}

              <div className="flex items-start justify-between gap-4">
                <div>
                  <span
                    className="
                      font-mono text-[0.64rem]

                      tracking-[0.14em]

                      text-accent
                    "
                  >
                    DIRECT COMMUNICATION
                  </span>

                  <h3
                    id="contact-form-heading"
                    className="
                      mt-2 font-serif

                      text-[1.65rem]

                      font-extrabold leading-tight

                      text-text-light
                    "
                  >
                    Send a message
                  </h3>

                  <p
                    className="
                      mt-2 text-[0.82rem]

                      leading-relaxed

                      text-text-light-muted
                    "
                  >
                    Tell me about your idea, opportunity or project.
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className="
                    hidden h-11 w-11

                    shrink-0 place-items-center sm:grid

                    rounded-xl

                    border border-accent/20

                    bg-bg-dark text-accent
                  "
                >
                  <FaPaperPlane
                    size={18}
                    aria-hidden="true"
                    focusable="false"
                  />
                </span>
              </div>

              {/* =================================
                  FORM FIELDS

                  Disabled while submitting to
                  prevent unsent edits being lost.
                  ================================= */}

              <fieldset disabled={sending} className="m-0 min-w-0 border-0 p-0">
                <legend className="sr-only">
                  Your contact information and message
                </legend>

                {/* Name and email */}

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <label
                    htmlFor="contact-name"
                    className="flex min-w-0 flex-col gap-2"
                  >
                    <span className={LABEL_CLASS}>YOUR NAME *</span>

                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      maxLength={100}
                      autoComplete="name"
                      placeholder="Your full name"
                      className={INPUT_CLASS}
                    />
                  </label>

                  <label
                    htmlFor="contact-email"
                    className="flex min-w-0 flex-col gap-2"
                  >
                    <span className={LABEL_CLASS}>YOUR EMAIL *</span>

                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      maxLength={254}
                      autoComplete="email"
                      placeholder="you@company.com"
                      className={INPUT_CLASS}
                    />
                  </label>
                </div>

                {/* Subject */}

                <label
                  htmlFor="contact-subject"
                  className="mt-5 flex min-w-0 flex-col gap-2"
                >
                  <span className={LABEL_CLASS}>SUBJECT</span>

                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    maxLength={150}
                    placeholder="Internship, collaboration or project inquiry"
                    className={INPUT_CLASS}
                  />
                </label>

                {/* Message */}

                <div className="mt-5 flex min-w-0 flex-col gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor="contact-message" className={LABEL_CLASS}>
                      MESSAGE *
                    </label>

                    <span
                      id="contact-message-hint"
                      className="
                        font-mono text-[0.62rem]

                        text-text-light-muted
                      "
                    >
                      10–3000 characters
                    </span>
                  </div>

                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={6}
                    minLength={10}
                    maxLength={3000}
                    aria-describedby="contact-message-hint"
                    placeholder="Tell me what you're working on, the opportunity you have in mind, or simply introduce yourself..."
                    className={`
                      ${INPUT_CLASS}

                      min-h-[155px]

                      resize-y leading-relaxed
                    `}
                  />
                </div>

                {/* Spam honeypot */}

                <input
                  type="text"
                  name="_honey"
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />
              </fieldset>

              {/* =================================
                  PRIVACY NOTICE
                  ================================= */}

              <p
                id="contact-privacy"
                className="
                  mt-4 text-[0.68rem]

                  leading-relaxed

                  text-text-light-muted
                "
              >
                Your submitted details are processed by FormSubmit to deliver
                your message to my email. Please do not include passwords or
                sensitive information.
              </p>

              {/* =================================
                  SUBMIT BUTTON
                  ================================= */}

              <button
                ref={submitRef}
                type="submit"
                disabled={sending}
                aria-describedby="contact-privacy"
                className={`
                  magnetic mt-5

                  inline-flex min-h-[44px] w-full

                  items-center justify-center gap-3

                  rounded-full

                  bg-accent text-accent-ink

                  px-6 py-3.5

                  text-[0.90rem]

                  font-bold tracking-wide

                  hover:bg-accent-hover

                  disabled:opacity-60

                  disabled:cursor-not-allowed

                  ${FOCUS_CLASS}

                  ${TRANSITION_CLASS}
                `}
              >
                {sending ? (
                  <>
                    <span
                      aria-hidden="true"
                      className="
                        h-4 w-4 shrink-0

                        rounded-full

                        border-2 border-accent-ink/30

                        border-t-accent-ink

                        motion-safe:animate-spin
                      "
                    />
                    Sending message...
                  </>
                ) : (
                  <>
                    <FaPaperPlane
                      size={15}
                      aria-hidden="true"
                      focusable="false"
                    />
                    Send message
                    <span aria-hidden="true">→</span>
                  </>
                )}
              </button>

              {/* =================================
                  FORM ERROR
                  ================================= */}

              {error && (
                <div
                  role="alert"
                  className="
                    mt-4 break-words

                    rounded-xl

                    border border-red-400/25

                    bg-red-400/10

                    px-4 py-3

                    text-[0.82rem]

                    leading-relaxed

                    text-[#FFB4B4]
                  "
                >
                  {error}
                </div>
              )}

              {/* =================================
                  FORM SUCCESS
                  ================================= */}

              {sent && (
                <div
                  role="status"
                  aria-atomic="true"
                  className="
                    mt-4 rounded-xl

                    border border-green-400/25

                    bg-green-400/10

                    px-4 py-4

                    text-[#B6F5B6]
                  "
                >
                  <div
                    className="
                      flex items-center gap-2

                      text-[0.86rem] font-bold
                    "
                  >
                    <FaCheck size={15} aria-hidden="true" focusable="false" />
                    Message submitted successfully.
                  </div>

                  <p
                    className="
                      mt-2 text-[0.78rem]

                      leading-relaxed
                    "
                  >
                    Thank you for reaching out. Your submission has been
                    accepted by the email service.
                  </p>
                </div>
              )}

              {/* =================================
                  ALTERNATIVE CONTACT METHOD
                  ================================= */}

              <div
                className="
                  mt-5 flex flex-wrap

                  items-center justify-between gap-3

                  border-t border-accent/15

                  pt-4
                "
              >
                <span
                  className="
                    text-[0.70rem]

                    text-text-light-muted
                  "
                >
                  Prefer a direct conversation?
                </span>

                <a
                  href={`mailto:${portfolio.email}`}
                  className={`
                    inline-flex min-h-[24px]

                    items-center gap-1

                    rounded-sm

                    font-mono text-[0.70rem]

                    font-bold text-accent

                    hover:text-text-light

                    ${FOCUS_CLASS}

                    ${TRANSITION_CLASS}
                  `}
                >
                  EMAIL ME
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </form>
          </div>
        </div>

        {/* =======================================
            PORTFOLIO FOOTER
            ======================================= */}

        <footer className="mt-12 border-t border-accent/20 pt-6">
          <div
            className="
              flex flex-col

              items-center justify-between gap-5

              sm:flex-row
            "
          >
            {/* Personal branding */}

            <div className="text-center sm:text-left">
              <p
                className="
                  font-serif text-[1.25rem]

                  font-extrabold text-text-light
                "
              >
                {portfolio.name}

                <span aria-hidden="true" className="text-accent">
                  .
                </span>
              </p>

              <p
                className="
                  mt-1 font-mono

                  text-[0.62rem]

                  tracking-wide

                  text-text-light-muted
                "
              >
                AI / ML · FULL-STACK ENGINEERING
              </p>
            </div>

            {/* ===================================
                ACCESSIBLE FOOTER SOCIAL ICONS
                =================================== */}

            <nav
              aria-label="Social media profiles"
              className="flex flex-wrap items-center justify-center gap-2"
            >
              {socialProfiles.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.name} profile`}
                    title={social.name}
                    className={`
                      grid h-11 w-11

                      place-items-center

                      rounded-full

                      border border-accent/20

                      bg-bg-dark-card text-accent

                      hover:bg-accent

                      hover:text-accent-ink

                      ${FOCUS_CLASS}

                      ${TRANSITION_CLASS}
                    `}
                  >
                    <Icon size={15} aria-hidden="true" focusable="false" />
                  </a>
                );
              })}
            </nav>

            {/* ===================================
                BACK TO TOP
                =================================== */}

            <button
              type="button"
              onClick={scrollToTop}
              className={`
                inline-flex min-h-[44px]

                items-center justify-center gap-2

                rounded-full

                border border-accent/25

                px-4 py-2

                font-mono text-[0.66rem]

                font-bold text-accent

                hover:bg-accent/10

                ${FOCUS_CLASS}

                ${TRANSITION_CLASS}
              `}
            >
              BACK TO TOP
              <FaArrowUp size={11} aria-hidden="true" focusable="false" />
            </button>
          </div>

          {/* =====================================
              COPYRIGHT & TECHNOLOGY STACK
              ===================================== */}

          <div
            className="
              mt-6 flex flex-wrap

              items-center justify-between gap-3

              border-t border-text-light/5

              pt-4

              font-mono text-[0.65rem]

              leading-relaxed

              text-text-light-muted
            "
          >
            <span>
              © {new Date().getFullYear()} {portfolio.name} ·{" "}
              {portfolio.location}
            </span>

            <span className="inline-flex items-center gap-2">
              <FaCode size={13} aria-hidden="true" focusable="false" />
              React · TypeScript · Tailwind · GSAP · Vite
            </span>
          </div>
          {/* Persistent public visitor counter */}

          <div className="mt-6 flex flex-col items-center gap-2">
            <VisitorCounter />
            <PrivacyNotice />
          </div>
        </footer>
      </div>
    </section>
  );
}
