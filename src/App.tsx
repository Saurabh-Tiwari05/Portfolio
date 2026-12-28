import { lazy, Suspense, useEffect } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
} from "react-router-dom";

// =====================================================
// PORTFOLIO DATA
// =====================================================

import { portfolio } from "@/data/portfolio";

// =====================================================
// CONTEXT & HOOKS
// =====================================================

import { LenisProvider, useLenisInstance } from "@/context/LenisContext";

import { useCursor } from "@/hooks/useCursor";
import { useReveal } from "@/components/editorial/Reveal";
import { requestScrollRefresh } from "@/lib/gsap";

// =====================================================
// GLOBAL VISUAL COMPONENTS
// =====================================================

import { CustomCursor } from "@/components/CustomCursor";
import { GrainOverlay } from "@/components/GrainOverlay";
import { ScrollProgress } from "@/components/editorial/ScrollProgress";

// =====================================================
// HOMEPAGE SECTIONS
// =====================================================

import { NavbarEditorial } from "@/components/editorial/NavbarEditorial";
import { HeroEditorial } from "@/components/editorial/HeroEditorial";
import { ProjectsEditorial } from "@/components/editorial/ProjectsEditorial";
import { ProcessSkills } from "@/components/editorial/ProcessSkills";
import { EducationEditorial } from "@/components/editorial/EducationEditorial";
import { ExperienceEditorial } from "@/components/editorial/ExperienceEditorial";
import { CertificationsEditorial } from "@/components/editorial/CertificationsEditorial";
import { HackathonsEditorial } from "@/components/editorial/HackathonsEditorial";
import { ContactEditorial } from "@/components/editorial/ContactEditorial";

// =====================================================
// LAZY-LOADED PAGES
// =====================================================

const Archive = lazy(() => import("@/pages/Archive"));

// =====================================================
// ROUTE SCROLL MANAGEMENT
// =====================================================

function RouteScrollManager() {
  const { pathname, hash } = useLocation();

  const lenis = useLenisInstance();

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      // Ensure Lenis has the current page dimensions.

      lenis?.resize();

      // ===============================================
      // HOMEPAGE SECTION NAVIGATION
      // ===============================================

      if (pathname === "/" && hash) {
        let targetId = hash.slice(1);

        try {
          targetId = decodeURIComponent(targetId);
        } catch {
          // Preserve the original ID if decoding fails.
        }

        const target = document.getElementById(targetId);

        if (target) {
          const margin =
            parseFloat(window.getComputedStyle(target).scrollMarginTop) || 0;

          if (lenis) {
            lenis.scrollTo(target, {
              immediate: true,
              offset: -margin,
            });
          } else {
            target.scrollIntoView({
              behavior: "instant",
              block: "start",
            });
          }

          requestScrollRefresh();

          return;
        }
      }

      // ===============================================
      // PAGE NAVIGATION
      // ===============================================

      // Archive hash values represent collection filters,
      // rather than normal section anchors.

      if (lenis) {
        lenis.scrollTo(0, {
          immediate: true,
        });
      } else {
        window.scrollTo({
          top: 0,
          left: 0,
          behavior: "instant",
        });
      }

      requestScrollRefresh();
    });

    return () => {
      window.cancelAnimationFrame(frame);
    };
  }, [pathname, hash, lenis]);

  return null;
}

// =====================================================
// PAGE LOADING FALLBACK
// =====================================================

function PageFallback() {
  return (
    <div
      role="status"
      className="
        flex min-h-screen flex-col
        items-center justify-center gap-5

        bg-bg-light text-text-dark
      "
    >
      <div
        aria-hidden="true"
        className="
          h-10 w-10 rounded-full

          border-2 border-accent
          border-t-transparent

          animate-spin
          motion-reduce:animate-none
        "
      />

      <p
        className="
          font-mono text-[0.72rem]
          font-bold tracking-[0.18em]
          text-text-muted
        "
      >
        LOADING COLLECTION...
      </p>
    </div>
  );
}

// =====================================================
// MAIN PORTFOLIO HOMEPAGE
// =====================================================

function EditorialShell() {
  const revealRef = useReveal();

  return (
    <div
      ref={revealRef}
      className="
        min-h-screen
        bg-bg-light text-text-dark
      "
    >
      {/* Main floating navbar */}

      <NavbarEditorial />

      <main id="main-content">
        {/* 01 — Personal introduction */}

        <HeroEditorial />

        {/* 02 — Selected projects */}

        <ProjectsEditorial />

        {/* 03 — Engineering workflow & skills */}

        <ProcessSkills />

        {/* 04 — Academic journey */}

        <EducationEditorial />

        {/* Professional experience — optional */}

        {portfolio.experience.length > 0 && <ExperienceEditorial />}

        {/* 05 — Competitions & achievements */}

        <HackathonsEditorial />

        {/* 06 — Certifications & learning */}

        {portfolio.certifications.length > 0 && <CertificationsEditorial />}

        {/* Services reserved for a future page */}

        {/* 07 — Contact */}

        <ContactEditorial />
      </main>
    </div>
  );
}

// =====================================================
// PAGE NOT FOUND
// =====================================================

function NotFound() {
  return (
    <main
      className="
        relative isolate overflow-hidden

        flex min-h-screen flex-col
        items-center justify-center

        bg-bg-light text-text-dark

        px-6 py-16 text-center
      "
    >
      {/* Decorative background */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0
        "
        style={{
          background: `
            radial-gradient(
              ellipse at center,
              rgb(var(--accent-rgb) / 0.12),
              transparent 65%
            )
          `,
        }}
      />

      <div className="relative">
        {/* Status label */}

        <p
          className="
            font-mono text-[0.72rem]
            font-bold tracking-[0.2em]
            text-accent-burgundy
          "
        >
          SYSTEM / PAGE NOT FOUND
        </p>

        {/* Error number */}

        <h1
          className="
            mt-4 font-serif

            text-[clamp(6rem,20vw,15rem)]

            font-extrabold
            leading-none tracking-[-0.06em]

            text-text-dark
          "
        >
          404
          <span className="text-accent">.</span>
        </h1>

        {/* Error heading */}

        <h2
          className="
            mt-4 font-serif italic

            text-[clamp(1.5rem,4vw,2.8rem)]

            text-accent-burgundy
          "
        >
          Lost in the code.
        </h2>

        {/* Description */}

        <p
          className="
            mx-auto mt-4 max-w-[420px]

            text-sm leading-relaxed
            text-text-muted
          "
        >
          The page you're looking for doesn't exist or may have been moved.
        </p>

        {/* Navigation actions */}

        <div
          className="
            mt-8 flex flex-wrap
            justify-center gap-3
          "
        >
          <Link
            to="/"
            className="
              rounded-full

              bg-primary-button
              text-primary-button-ink

              px-6 py-3

              font-mono text-[0.72rem]
              font-bold tracking-wide

              hover:bg-primary-hover

              transition-colors

              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-accent
            "
          >
            ← BACK TO PORTFOLIO
          </Link>

          <Link
            to="/archive"
            className="
              rounded-full

              border border-accent/30
              bg-bg-card text-text-dark

              px-6 py-3

              font-mono text-[0.72rem]
              font-bold tracking-wide

              hover:bg-accent/10

              transition-colors

              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-accent
            "
          >
            EXPLORE ARCHIVE ↗
          </Link>
        </div>

        {/* Personal branding */}

        <p
          className="
            mt-12 font-mono

            text-[0.65rem]
            tracking-[0.16em]

            text-text-muted
          "
        >
          CURIOSITY / CODE / CREATION
        </p>
      </div>
    </main>
  );
}

// =====================================================
// APPLICATION ROUTES
// =====================================================

function AppRoutes() {
  return (
    <Suspense fallback={<PageFallback />}>
      <Routes>
        {/* Homepage */}

        <Route path="/" element={<EditorialShell />} />

        {/* Lazy-loaded engineering archive */}

        <Route path="/archive" element={<Archive />} />

        {/* Unknown routes */}

        <Route path="*" element={<NotFound />} />
      </Routes>

      {/* Synchronize scroll position after route rendering */}

      <RouteScrollManager />
    </Suspense>
  );
}

// =====================================================
// ROOT APPLICATION
// =====================================================

export default function App() {
  // Initialize the custom cursor.

  useCursor();

  // ===============================================
  // MANUAL SCROLL RESTORATION
  // ===============================================

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      !("scrollRestoration" in window.history)
    ) {
      return;
    }

    const previous = window.history.scrollRestoration;

    window.history.scrollRestoration = "manual";

    return () => {
      window.history.scrollRestoration = previous;
    };
  }, []);

  return (
    <>
      {/* =============================================
          GLOBAL VISUAL EFFECTS
          ============================================= */}

      <CustomCursor />

      <GrainOverlay />

      <ScrollProgress />

      {/* =============================================
          SMOOTH SCROLLING & ROUTING
          ============================================= */}

      <LenisProvider enabled>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </LenisProvider>
    </>
  );
}
