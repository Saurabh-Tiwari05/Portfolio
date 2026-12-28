import { useEffect, useState } from "react";
import { FaGlobe } from "react-icons/fa";

const STORAGE_KEY = "portfolio-visitor-id";

let pendingRequest: Promise<number> | null = null;

// Generate and preserve an anonymous browser identifier.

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

// Share requests to prevent duplicate React StrictMode calls.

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

// =====================================================
// VISITOR COUNTER
// =====================================================

export function VisitorCounter() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let mounted = true;

    fetchVisitorCount()
      .then((total) => {
        if (mounted) {
          setCount(total);
        }
      })
      .catch(() => {
        // Do not interrupt the website if Redis is unavailable.
      });

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div
      role="status"
      aria-label={
        count === null
          ? "Visitor count unavailable"
          : `${count} portfolio visits`
      }
      className="
        inline-flex items-center gap-3

        rounded-xl
        border border-accent/20

        bg-text-light/[0.03]

        px-4 py-3

        text-text-light
      "
    >
      <FaGlobe size={20} className="shrink-0 text-accent" aria-hidden="true" />

      <div>
        <p
          className="
            font-mono text-[0.60rem]
            tracking-[0.14em]
            text-text-light-muted
          "
        >
          PORTFOLIO VISITS
        </p>

        <p
          className="
            mt-1 font-mono text-lg
            font-bold tabular-nums
            tracking-wider text-accent
          "
        >
          {count === null ? "—" : count.toLocaleString("en-IN")}
        </p>
      </div>
    </div>
  );
}
