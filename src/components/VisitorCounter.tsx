import { useEffect, useState } from "react";
import { FaGlobe } from "react-icons/fa";

const STORAGE_KEY = "portfolio-visitor-id";

let pendingRequest: Promise<number> | null = null;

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

function fetchVisitorCount(): Promise<number> {
  if (pendingRequest) {
    return pendingRequest;
  }

  const visitorId = getVisitorId();

  pendingRequest = (async () => {
    const response = await fetch("/api/visitors", {
      method: visitorId ? "POST" : "GET",

      headers: visitorId ? { "Content-Type": "application/json" } : undefined,

      body: visitorId ? JSON.stringify({ visitorId }) : undefined,

      cache: "no-store",

      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      throw new Error("Visitor counter unavailable");
    }

    const data = await response.json();

    if (!Number.isSafeInteger(data.count) || data.count < 0) {
      throw new Error("Invalid visitor count");
    }

    return data.count as number;
  })().finally(() => {
    pendingRequest = null;
  });

  return pendingRequest;
}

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
        // Keep the portfolio functional if the API fails.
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
    count === null ? "\u2014" : count.toString().padStart(6, "0");

  return (
    <div
      role="status"
      aria-busy={isLoading}
      title="Estimated browser visits, counted once per 24-hour period"
      className="
        group inline-flex max-w-full
        items-center gap-3

        rounded-xl
        border border-text-dark/20
        bg-bg-card/60

        px-4 py-3
        sm:px-5

        transition-all duration-300 ease-out

        hover:border-accent-burgundy
        hover:bg-bg-card
        hover:shadow-md

        motion-reduce:transition-none
      "
    >
      {/* Globe icon */}

      <span
        aria-hidden="true"
        className="
          grid h-10 w-10 shrink-0
          place-items-center

          rounded-full
          border border-accent-burgundy/20
          bg-accent-burgundy/10

          text-accent-burgundy

          transition-transform duration-300
          motion-safe:group-hover:scale-110
          motion-reduce:transition-none
        "
      >
        <FaGlobe size={18} />
      </span>

      {/* Counter information */}

      <div className="flex min-w-0 flex-col gap-1">
        <span
          className="
            font-mono
            text-[0.60rem] sm:text-[0.68rem]
            font-bold
            tracking-[0.12em]

            text-text-dark
          "
        >
          TOTAL PORTFOLIO VISITS
        </span>

        <span
          className="
            font-mono
            text-xl sm:text-2xl
            font-bold
            tabular-nums
            tracking-wider

            text-text-dark
          "
        >
          {formattedCount}
        </span>

        {count === null && (
          <span
            className="
              font-mono text-[0.60rem]
              text-text-muted
            "
          >
            {isLoading ? "Loading visits..." : "Temporarily unavailable"}
          </span>
        )}
      </div>
    </div>
  );
}
