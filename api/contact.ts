import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";
import { createHash } from "node:crypto";

// =====================================================
// CONFIGURATION
// =====================================================

const EMAILJS_ENDPOINT = "https://api.emailjs.com/api/v1.0/email/send";

const EMAILJS_TIMEOUT = 10000;

const environment =
  process.env.VERCEL_ENV === "production" ? "production" : "development";

// =====================================================
// JSON RESPONSE
// =====================================================

function json(
  data: Record<string, unknown>,
  status = 200,
  headers: Record<string, string> = {},
) {
  return Response.json(data, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      ...headers,
    },
  });
}

// =====================================================
// CONTACT API
// =====================================================

export async function handler(request: Request) {
  if (request.method !== "POST") {
    return json(
      {
        success: false,
        message: "Method not allowed.",
      },
      405,
      { Allow: "POST" },
    );
  }

  // ===================================================
  // ORIGIN VALIDATION
  // ===================================================

  const origin = request.headers.get("origin");
  const requestOrigin = new URL(request.url).origin;

  if (
    (origin && origin !== requestOrigin) ||
    request.headers.get("sec-fetch-site") === "cross-site"
  ) {
    return json(
      {
        success: false,
        message: "Forbidden request.",
      },
      403,
    );
  }

  // ===================================================
  // CONTENT TYPE
  // ===================================================

  const contentType = request.headers.get("content-type") ?? "";

  if (!contentType.includes("application/json")) {
    return json(
      {
        success: false,
        message: "Invalid content type.",
      },
      415,
    );
  }

  // ===================================================
  // ENVIRONMENT VARIABLES
  // ===================================================

  const serviceId = process.env.EMAILJS_SERVICE_ID;
  const templateId = process.env.EMAILJS_TEMPLATE_ID;
  const publicKey = process.env.EMAILJS_PUBLIC_KEY;
  const privateKey = process.env.EMAILJS_PRIVATE_KEY;

  if (
    !serviceId ||
    !templateId ||
    !publicKey ||
    !privateKey ||
    !process.env.UPSTASH_REDIS_REST_URL ||
    !process.env.UPSTASH_REDIS_REST_TOKEN
  ) {
    return json(
      {
        success: false,
        message: "Contact service temporarily unavailable.",
      },
      503,
    );
  }

  // ===================================================
  // REQUEST PARSING
  // ===================================================

  let body: Record<string, unknown>;

  try {
    const raw = await request.text();

    if (new TextEncoder().encode(raw).length > 24000) {
      return json(
        {
          success: false,
          message: "Request is too large.",
        },
        413,
      );
    }

    const parsed: unknown = JSON.parse(raw);

    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error("Invalid request");
    }

    body = parsed as Record<string, unknown>;
  } catch {
    return json(
      {
        success: false,
        message: "Invalid request data.",
      },
      400,
    );
  }

  // ===================================================
  // HONEYPOT SPAM PROTECTION
  // ===================================================

  if (body._honey) {
    return json({ success: true });
  }

  // ===================================================
  // FIELD NORMALIZATION
  // ===================================================

  const name = typeof body.name === "string" ? body.name.trim() : "";

  const email = typeof body.email === "string" ? body.email.trim() : "";

  const subject = typeof body.subject === "string" ? body.subject.trim() : "";

  const message = typeof body.message === "string" ? body.message.trim() : "";

  // ===================================================
  // SERVER-SIDE VALIDATION
  // ===================================================

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (
    name.length < 2 ||
    name.length > 100 ||
    email.length > 254 ||
    !emailPattern.test(email) ||
    subject.length > 150 ||
    message.length < 10 ||
    message.length > 3000 ||
    /[\r\n]/.test(name) ||
    /[\r\n]/.test(subject) ||
    /[\r\n]/.test(email)
  ) {
    return json(
      {
        success: false,
        message: "Please check your form details.",
      },
      400,
    );
  }

  try {
    // =================================================
    // REDIS RATE LIMITING
    // =================================================

    const redis = Redis.fromEnv();

    const ip =
      request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "unknown";

    const identifier = createHash("sha256").update(ip).digest("hex");

    const rateLimit = new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(3, "10 m"),
      prefix: `portfolio:${environment}:contact:ip`,
      analytics: false,
      timeout: 2500,
    });

    const limit = await rateLimit.limit(identifier);

    if (limit.reason === "timeout") {
      return json(
        {
          success: false,
          message: "Contact service temporarily unavailable.",
        },
        503,
      );
    }

    if (!limit.success) {
      return json(
        {
          success: false,
          message: "Too many requests. Please try again later.",
        },
        429,
        {
          "Retry-After": String(
            Math.max(1, Math.ceil((limit.reset - Date.now()) / 1000)),
          ),
        },
      );
    }

    // =================================================
    // GLOBAL EMAIL QUOTA PROTECTION
    // =================================================

    const globalLimit = new Ratelimit({
      redis,
      limiter: Ratelimit.fixedWindow(150, "30 d"),
      prefix: `portfolio:${environment}:contact:global`,
      analytics: false,
      timeout: 2500,
    });

    const quota = await globalLimit.limit("all");

    if (quota.reason === "timeout") {
      return json(
        {
          success: false,
          message: "Contact service temporarily unavailable.",
        },
        503,
      );
    }

    if (!quota.success) {
      return json(
        {
          success: false,
          message:
            "Contact form temporarily unavailable. Please email me directly.",
        },
        429,
      );
    }

    // =================================================
    // EMAILJS SERVER-SIDE REQUEST
    // =================================================

    const response = await fetch(EMAILJS_ENDPOINT, {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        service_id: serviceId,
        template_id: templateId,
        user_id: publicKey,
        accessToken: privateKey,

        template_params: {
          name,
          email,
          subject: subject || "General Inquiry",
          message,
        },
      }),

      signal: AbortSignal.timeout(EMAILJS_TIMEOUT),
    });

    if (!response.ok) {
      console.error("[Contact API] EmailJS rejected request:", response.status);

      return json(
        {
          success: false,
          message: "Unable to send your message. Please email me directly.",
        },
        502,
      );
    }

    // =================================================
    // SUCCESS
    // =================================================

    return json({
      success: true,
      message: "Message sent successfully.",
    });
  } catch (error: unknown) {
    console.error(
      "[Contact API]",
      error instanceof Error ? error.name : "Unknown error",
    );

    return json(
      {
        success: false,
        message: "Delivery could not be confirmed. Please email me directly.",
      },
      503,
    );
  }
}

export default {
  fetch: handler,
};
