import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";
import { createHash } from "node:crypto";
// =====================================================
// CONFIGURATION
// =====================================================

const VISIT_TTL = 60 * 60 * 24;

const environment =
  process.env.VERCEL_ENV === "production" ? "production" : "development";

const prefix = `portfolio:${environment}:visitors`;

const counterKey = `${prefix}:total`;

let redis: Redis | undefined;
let ratelimit: Ratelimit | undefined;

// =====================================================
// REDIS INITIALIZATION
// =====================================================

function getServices() {
  if (
    !process.env.UPSTASH_REDIS_REST_URL ||
    !process.env.UPSTASH_REDIS_REST_TOKEN
  ) {
    throw new Error("Redis configuration missing");
  }

  redis ??= Redis.fromEnv();

  ratelimit ??= new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(20, "60 s"),
    prefix: `${prefix}:ratelimit`,
    analytics: false,
    timeout: 3000,
  });

  return { redis, ratelimit };
}

// =====================================================
// ATOMIC VISITOR COUNTING
// =====================================================

const countVisitScript = `
  if redis.call("EXISTS", KEYS[2]) == 0 then
    local total = redis.call("INCR", KEYS[1])

    redis.call(
      "SET",
      KEYS[2],
      "1",
      "EX",
      ARGV[1]
    )

    return total
  end

  return tonumber(redis.call("GET", KEYS[1]) or "0")
`;

// =====================================================
// RESPONSE HELPER
// =====================================================

function json(
  data: Record<string, unknown>,
  status = 200,
  extraHeaders: Record<string, string> = {},
) {
  return Response.json(data, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      ...extraHeaders,
    },
  });
}

// =====================================================
// VISITOR API
// =====================================================

export async function handler(request: Request) {
  const method = request.method.toUpperCase();

  if (method !== "GET" && method !== "POST") {
    return json({ error: "Method not allowed" }, 405, { Allow: "GET, POST" });
  }

  // Reject cross-site browser requests.

  if (request.headers.get("sec-fetch-site") === "cross-site") {
    return json({ error: "Forbidden" }, 403);
  }

  const origin = request.headers.get("origin");

  if (origin && origin !== new URL(request.url).origin) {
    return json({ error: "Forbidden" }, 403);
  }

  try {
    const { redis, ratelimit } = getServices();

    // Rate-limit using a hashed network identifier.
    // Raw IP addresses are not stored in Redis keys.

    const ip =
      request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() ||
      "unknown";

    const networkId = createHash("sha256").update(ip).digest("hex");

    const limit = await ratelimit.limit(networkId);

    if (limit.reason === "timeout") {
      return json({ error: "Visitor counter temporarily unavailable" }, 503);
    }

    if (!limit.success) {
      return json({ error: "Too many requests. Try again later." }, 429, {
        "Retry-After": "60",
      });
    }

    // GET: Read the current count without increasing it.

    if (method === "GET") {
      const count = await redis.get<number>(counterKey);

      return json({
        count: count ?? 0,
      });
    }

    // POST: Register an eligible browser visit.

    const contentType = request.headers.get("content-type") ?? "";

    if (!contentType.includes("application/json")) {
      return json({ error: "Expected JSON body" }, 415);
    }

    const rawBody = await request.text();

    if (rawBody.length > 1024) {
      return json({ error: "Request too large" }, 413);
    }

    let body: { visitorId?: unknown };

    try {
      body = JSON.parse(rawBody);
    } catch {
      return json({ error: "Invalid JSON" }, 400);
    }

    if (
      !body ||
      typeof body !== "object" ||
      typeof body.visitorId !== "string" ||
      !/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(
        body.visitorId,
      )
    ) {
      return json({ error: "Invalid visitor identifier" }, 400);
    }

    const visitorHash = createHash("sha256")
      .update(body.visitorId.toLowerCase())
      .digest("hex");

    const visitorKey = `${prefix}:seen:${visitorHash}`;

    // Atomic deduplication and increment.

    const count = await redis.eval(
      countVisitScript,
      [counterKey, visitorKey],
      [VISIT_TTL],
    );

    return json({
      count: Number(count),
    });
  } catch {
    // Never expose credentials or internal database errors.

    console.error("[Visitor API] Request failed");

    return json({ error: "Visitor counter temporarily unavailable" }, 503);
  }
}
export default {
  fetch: handler,
};
