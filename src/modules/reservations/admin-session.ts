import { createHmac, timingSafeEqual } from "node:crypto";

export const ADMIN_COOKIE_NAME = "kalipano_admin_session";
const SESSION_SECONDS = 60 * 60 * 8;

function getSessionSecret(): string {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret || secret.length < 32) throw new Error("ADMIN_SESSION_SECRET must contain at least 32 characters.");
  return secret;
}

function sign(value: string): string {
  return createHmac("sha256", getSessionSecret()).update(value).digest("hex");
}

export function verifyAdminPassword(password: string): boolean {
  const configured = process.env.RESERVATIONS_ADMIN_PASSWORD;
  if (!configured || configured.length < 16) throw new Error("RESERVATIONS_ADMIN_PASSWORD must contain at least 16 characters.");
  const providedBuffer = Buffer.from(password);
  const configuredBuffer = Buffer.from(configured);
  if (providedBuffer.length !== configuredBuffer.length) return false;
  return timingSafeEqual(providedBuffer, configuredBuffer);
}

export function createAdminSessionCookie(): string {
  const expiresAt = Math.floor(Date.now() / 1000) + SESSION_SECONDS;
  const payload = String(expiresAt);
  const signature = sign(payload);
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return ADMIN_COOKIE_NAME + "=" + payload + "." + signature +
    "; HttpOnly; SameSite=Strict; Path=/api/admin; Max-Age=" + SESSION_SECONDS + secure;
}

export function clearAdminSessionCookie(): string {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return ADMIN_COOKIE_NAME + "=; HttpOnly; SameSite=Strict; Path=/api/admin; Max-Age=0" + secure;
}

export function hasValidAdminSession(request: Request): boolean {
  const cookies = request.headers.get("cookie") || "";
  const cookie = cookies.split(";").map((item) => item.trim()).find((item) => item.startsWith(ADMIN_COOKIE_NAME + "="));
  if (!cookie) return false;

  const token = cookie.slice(ADMIN_COOKIE_NAME.length + 1);
  const [expiresAt, signature] = token.split(".");
  if (!expiresAt || !signature || !/^\d+$/.test(expiresAt)) return false;
  if (Number(expiresAt) <= Math.floor(Date.now() / 1000)) return false;

  try {
    const expected = Buffer.from(sign(expiresAt), "hex");
    const actual = Buffer.from(signature, "hex");
    return expected.length === actual.length && timingSafeEqual(expected, actual);
  } catch {
    return false;
  }
}

export function isSameOriginRequest(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).origin === new URL(request.url).origin;
  } catch {
    return false;
  }
}
