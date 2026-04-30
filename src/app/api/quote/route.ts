import { NextRequest, NextResponse } from "next/server";

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

/** Trim string and enforce a max length. Returns empty string for non-strings. */
function sanitize(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* ------------------------------------------------------------------ */
/*  Simple in-memory rate limiter (max N per IP per hour)              */
/* ------------------------------------------------------------------ */

type SubmissionRecord = { count: number; resetAt: number };

const rateLimitMap = new Map<string, SubmissionRecord>();

const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000; // 1 hour

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(ip);

  if (!record || now > record.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  record.count++;
  return record.count > RATE_LIMIT_MAX;
}

// Periodically clean up expired entries every 10 minutes
if (typeof globalThis !== "undefined") {
  setInterval(() => {
    const now = Date.now();
    for (const [key, record] of rateLimitMap.entries()) {
      if (now > record.resetAt) rateLimitMap.delete(key);
    }
  }, 10 * 60 * 1000);
}

/* ------------------------------------------------------------------ */
/*  POST handler                                                       */
/* ------------------------------------------------------------------ */

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many submissions. Please try again later." },
        { status: 429 }
      );
    }

    // Body size check (reject if > 10KB)
    const contentLength = request.headers.get("content-length");
    if (contentLength && parseInt(contentLength, 10) > 10_240) {
      return NextResponse.json(
        { error: "Request body too large." },
        { status: 413 }
      );
    }

    const body = await request.json();

    // Sanitize inputs
    const fullName = sanitize(body.fullName, 100);
    const phone = sanitize(body.phone, 20);
    const email = sanitize(body.email, 100);
    const location = sanitize(body.location, 200);
    const service = sanitize(body.service, 100);
    const projectType = sanitize(body.projectType, 100);
    const volume = sanitize(body.volume, 50);
    const date = sanitize(body.date, 20);
    const details = sanitize(body.details, 2000);

    // Required field check
    if (!fullName || !phone || !email || !location) {
      return NextResponse.json(
        { error: "Missing required fields. Please provide your name, phone, email, and project location." },
        { status: 400 }
      );
    }

    // Phone validation: digits only, 7-15 characters
    const digitsOnly = phone.replace(/\D/g, "");
    if (digitsOnly.length < 7 || digitsOnly.length > 15) {
      return NextResponse.json(
        { error: "Please enter a valid phone number (7-15 digits)." },
        { status: 400 }
      );
    }

    // Email validation
    if (!EMAIL_RE.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    // In production, you would save this to a database and/or send an email
    // For now, we'll log it and return success
    console.log("Quote request received:", {
      fullName,
      phone,
      email,
      location,
      service,
      projectType,
      volume: volume || "Not specified",
      date: date || "Not specified",
      details: details || "None",
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json(
      { success: true, message: "Quote request received" },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
