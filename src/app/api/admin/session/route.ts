import { NextResponse } from "next/server";
import {
  clearAdminSessionCookie,
  createAdminSessionCookie,
  hasValidAdminSession,
  isSameOriginRequest,
  verifyAdminPassword
} from "@/modules/reservations/admin-session";

export const runtime = "nodejs";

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
    if (typeof body.password !== "string" || body.password.length > 256 || !verifyAdminPassword(body.password)) {
      return NextResponse.json({ error: "The password is incorrect." }, { status: 401 });
    }

    const response = NextResponse.json({ authenticated: true });
    response.headers.set("Set-Cookie", createAdminSessionCookie());
    response.headers.set("Cache-Control", "no-store");
    return response;
  } catch (error) {
    console.error("Admin login failed:", error instanceof Error ? error.message : error);
    return NextResponse.json({ error: "Admin login is not configured." }, { status: 503 });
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
