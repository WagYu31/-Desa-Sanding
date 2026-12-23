import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  createSessionToken,
  isAdminAuthenticated,
  verifyAdminCredentials,
} from "@/lib/admin-auth";
import { isNeonConfigured } from "@/lib/neon";

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  return NextResponse.json({
    authenticated,
    storageMode: isNeonConfigured() ? "neon" : "local",
    passwordConfigured: Boolean(process.env.ADMIN_PASSWORD?.trim()),
  });
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { username?: string; password?: string };
    const username = String(body.username || "");
    const password = String(body.password || "");

    const check = verifyAdminCredentials(username, password);
    if (!check.ok) {
      return NextResponse.json({ ok: false, error: check.error }, { status: 401 });
    }

    const token = createSessionToken(username.trim().toLowerCase());
    const res = NextResponse.json({
      ok: true,
      storageMode: isNeonConfigured() ? "neon" : "local",
    });

    res.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch {
    return NextResponse.json({ ok: false, error: "Permintaan login tidak valid." }, { status: 400 });
  }
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return res;
}
