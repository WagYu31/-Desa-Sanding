import crypto from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "sanding_admin_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

function getSessionSecret(): string {
  const configured = process.env.ADMIN_SESSION_SECRET?.trim();
  if (configured && configured.length >= 16) return configured;
  if (process.env.DATABASE_URL) {
    return crypto.createHash("sha256").update(`sanding:${process.env.DATABASE_URL}`).digest("hex");
  }
  return "sanding-local-dev-only-secret-change-in-prod";
}

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function verifyAdminCredentials(username: string, password: string): {
  ok: boolean;
  error?: string;
} {
  const envUser = (process.env.ADMIN_USERNAME || "hermawati").trim().toLowerCase();
  const envPass = process.env.ADMIN_PASSWORD?.trim();
  const isProd = process.env.NODE_ENV === "production";

  if (!envPass && isProd) {
    return {
      ok: false,
      error: "ADMIN_PASSWORD belum diatur di Environment Variables server.",
    };
  }

  const expectedPass = envPass || "sanding2026";
  const normalizedUser = username.trim().toLowerCase();
  const allowedUsers = new Set([envUser, "admin"]);

  if (!allowedUsers.has(normalizedUser) || !safeEqual(password, expectedPass)) {
    return { ok: false, error: "Username atau kata sandi operator salah." };
  }
  return { ok: true };
}

export function createSessionToken(username: string): string {
  const exp = Date.now() + SESSION_TTL_MS;
  const payload = Buffer.from(JSON.stringify({ u: username, exp })).toString("base64url");
  const sig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(payload)
    .digest("base64url");
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string | undefined): { valid: boolean; username?: string } {
  if (!token) return { valid: false };
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return { valid: false };

  const expected = crypto
    .createHmac("sha256", getSessionSecret())
    .update(payload)
    .digest("base64url");
  if (!safeEqual(sig, expected)) return { valid: false };

  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as {
      u?: string;
      exp?: number;
    };
    if (!parsed.exp || Date.now() > parsed.exp) return { valid: false };
    return { valid: true, username: parsed.u };
  } catch {
    return { valid: false };
  }
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const store = await cookies();
  const token = store.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token).valid;
}
