
import { useEffect, useState } from "react";
import { FaGlobe } from "react-icons/fa";

// =====================================================
// CONFIGURATION
// =====================================================

const STORAGE_KEY = "portfolio-visitor-id";

let pendingRequest: Promise<number> | null = null;

// =====================================================
// PERSISTENT BROWSER IDENTIFIER
// =====================================================

function getVisitorId(): string | null {
  try {
    const existingId = localStorage.getItem(STORAGE_KEY);

    if (
      existingId &&
      /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(
        existingId,
      )
    ) {
      return existingId;
    }

    const visitorId = crypto.randomUUID();

    localStorage.setItem(STORAGE_KEY, visitorId);

    return visitorId;
  } catch {
    return null;
  }
}

// =====================================================
// VISITOR API
// =====================================================

function fetchVisitorCount(): Promise<number> {
  if (pendingRequest) {
    return pendingRequest;
  }

  const visitorId = getVisitorId();

  pendingRequest = (async () => {
    const response = await fetch("/api/visitors", {
      method: visitorId ? "POST" : "GET",

      headers: visitorId
        ? { "Content-Type": "application/json" }
        : undefined,

      body: visitorId
        ? JSON.stringify({ visitorId })
        : undefined,

      cache: "no-store",

      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      throw new Error("Visitor counter unavailable");
    }

    const data = await response.json();

    if (
      !Number.isSafeInteger(data.count) ||
      data.count < 0
    ) {
      throw new Error("Invalid visitor count");
    }

    return data.count as number;
  })().finally(() => {
    pendingRequest = null;
  });

  return pendingRequest;
}

// =====================================================
// VISITOR COUNTER COMPONENT
// =====================================================

export function VisitorCounter() {
  const [count, setCount] = useState<number | null>(null);

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    fetchVisitorCount()
      .then((total) => {
        if (mounted) {
          setCount(total);
        }
      })
      .catch(() => {
        // Fail gracefully without interrupting the website.
      })
      .finally(() => {
        if (mounted) {
          setIsLoading(false);
        }
      });

    return () => {
      mounted = false;
    };
  }, []);

  const formattedCount =
    count === null
      ? "\u2014"
      : count.toString().padStart(6, "0");

  const statusLabel = isLoading
    ? "Loading portfolio visits"
    : count === null
      ? "Visitor count temporarily unavailable"
      : `${count.toLocaleString("en-IN")} portfolio visits`;

  return (
    <div
      role="status"
      aria-label={statusLabel}
      aria-busy={isLoading}
      title="Estimated browser visits, counted once per 24-hour period"
      className="
        inline-flex max-w-full
        flex-wrap items-center gap-2.5
        sm:gap-3
      "
    >
      {/* Visitor icon */}

      <span
        aria-hidden="true"
        className="
          grid h-9 w-9 shrink-0
          place-items-center
          rounded-full
          border border-accent/20
          bg-accent/10
          text-accent
        "
      >
        <FaGlobe size={15} />
      </span>

      {/* Actual visitor count */}

      <span
        aria-hidden="true"
        className="
          min-w-[6ch]
          font-mono
          text-base sm:text-lg
          font-bold
          tabular-nums
          tracking-wider
          text-accent
        "
      >
        {formattedCount}
      </span>

      {/* Decorative divider */}

      <span
        aria-hidden="true"
        className="
          h-5 w-px
          bg-accent/25
        "
      />

      {/* Counter label */}

      <span
        aria-hidden="true"
        className="
          font-mono
          text-[0.60rem]
          sm:text-[0.65rem]
          font-medium
          tracking-[0.12em]
          text-text-light-muted
        "
      >
        PORTFOLIO VISITS
      </span>

      {/* Successful connection indicator */}

      {count !== null && (
        <span
          aria-hidden="true"
          className="
            h-1.5 w-1.5 shrink-0
            rounded-full
            bg-emerald-500
          "
        />
      )}
    </div>
  );
}
