import { createHmac } from "node:crypto";
import { NextResponse } from "next/server";
import { getDbPool } from "@/lib/db";
import {
  clearAdminSessionCookie,
  createAdminSessionCookie,
  hasValidAdminSession,
  isSameOriginRequest,
  verifyAdminPassword
} from "@/modules/reservations/admin-session";

export const runtime = "nodejs";

function getLoginFingerprint(request: Request): string {
  const address = request.headers.get("x-real-ip")
    || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
    || "unknown";
  const secret = process.env.RESERVATION_RATE_LIMIT_SECRET || process.env.DATABASE_URL || "kalipano-admin-login";
  return createHmac("sha256", secret).update("admin:" + address).digest("hex");
}

export async function GET(request: Request) {
  const authenticated = hasValidAdminSession(request);
  return NextResponse.json({ authenticated }, {
    status: authenticated ? 200 : 401,
    headers: { "Cache-Control": "no-store" }
  });
}

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  }

  try {
    const body = await request.json() as { password?: unknown };
    if (typeof body.password !== "string" || body.password.length > 256) {
      return NextResponse.json({ error: "Enter your administrator password." }, { status: 400 });
    }

    const rate = await getDbPool().query(
      "INSERT INTO reservation_rate_limits (fingerprint, window_started_at, submission_count, updated_at) " +
      "VALUES ($1, NOW(), 1, NOW()) ON CONFLICT (fingerprint) DO UPDATE SET " +
      "window_started_at = CASE WHEN reservation_rate_limits.window_started_at < NOW() - INTERVAL '15 minutes' THEN NOW() ELSE reservation_rate_limits.window_started_at END, " +
      "submission_count = CASE WHEN reservation_rate_limits.window_started_at < NOW() - INTERVAL '15 minutes' THEN 1 ELSE reservation_rate_limits.submission_count + 1 END, " +
      "updated_at = NOW() RETURNING submission_count",
      [getLoginFingerprint(request)]
    );

    if (Number(rate.rows[0]?.submission_count || 0) > 8) {
      return NextResponse.json({ error: "Too many sign-in attempts. Try again in 15 minutes." }, {
        status: 429,
        headers: { "Retry-After": "900" }
      });
    }

    if (!verifyAdminPassword(body.password)) {
      return NextResponse.json({ error: "The password is incorrect." }, { status: 401 });
    }

    const response = NextResponse.json({ authenticated: true });
    response.headers.set("Set-Cookie", createAdminSessionCookie());
    response.headers.set("Cache-Control", "no-store");
    return response;
  } catch (error) {
    console.error("Admin login failed:", error instanceof Error ? error.message : error);
    return NextResponse.json({ error: "Admin login is not configured or the database is unavailable." }, { status: 503 });
  }
}

export async function DELETE(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  }

  const response = NextResponse.json({ authenticated: false });
  response.headers.set("Set-Cookie", clearAdminSessionCookie());
  response.headers.set("Cache-Control", "no-store");
  return response;
}
