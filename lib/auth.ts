import crypto from "crypto";
import { cookies } from "next/headers";
import { getPublicStudentById, type PublicStudent } from "./students";

export const SESSION_COOKIE_NAME = "cit_portal_session";

const DEFAULT_MAX_AGE = Number(process.env.SESSION_MAX_AGE_SECONDS || 86400);
const REMEMBER_MAX_AGE = Number(
  process.env.SESSION_REMEMBER_MAX_AGE_SECONDS || 604800
);

function getAuthSecret(): string {
  return (
    process.env.AUTH_SECRET ||
    "cit-portal-dev-secret-fallback-do-not-use-in-prod"
  );
}

export interface SessionPayload {
  sub: string;
  registerNo: string;
  exp: number;
}

function base64UrlEncode(input: Buffer | string): string {
  const buf = typeof input === "string" ? Buffer.from(input, "utf8") : input;
  return buf
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

function base64UrlDecode(input: string): string {
  const padded = input.replace(/-/g, "+").replace(/_/g, "/");
  const padLen = (4 - (padded.length % 4)) % 4;
  return Buffer.from(padded + "=".repeat(padLen), "base64").toString("utf8");
}

function sign(data: string): string {
  return base64UrlEncode(
    crypto.createHmac("sha256", getAuthSecret()).update(data).digest()
  );
}

export function createSessionToken(
  student: PublicStudent,
  rememberMe = false
): { token: string; maxAge: number } {
  const maxAge = rememberMe ? REMEMBER_MAX_AGE : DEFAULT_MAX_AGE;
  const header = base64UrlEncode(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const payload: SessionPayload = {
    sub: student.id,
    registerNo: student.registerNo,
    exp: Math.floor(Date.now() / 1000) + maxAge,
  };
  const encodedPayload = base64UrlEncode(JSON.stringify(payload));
  const signature = sign(`${header}.${encodedPayload}`);

  return {
    token: `${header}.${encodedPayload}.${signature}`,
    maxAge,
  };
}

export function verifySessionToken(token: string): SessionPayload | null {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;

    const [header, encodedPayload, signature] = parts;
    const expectedSignature = sign(`${header}.${encodedPayload}`);

    const sigBuf = Buffer.from(signature);
    const expectedBuf = Buffer.from(expectedSignature);
    if (
      sigBuf.length !== expectedBuf.length ||
      !crypto.timingSafeEqual(sigBuf, expectedBuf)
    ) {
      return null;
    }

    const payload = JSON.parse(base64UrlDecode(encodedPayload)) as SessionPayload;
    if (!payload.sub || !payload.exp) return null;
    if (payload.exp < Math.floor(Date.now() / 1000)) return null;

    return payload;
  } catch {
    return null;
  }
}

export async function getSessionStudent(): Promise<PublicStudent | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;

  const payload = verifySessionToken(token);
  if (!payload) return null;

  const student = getPublicStudentById(payload.sub);
  return student ?? null;
}

export function isSecureRequest(request?: Request): boolean {
  if (process.env.COOKIE_SECURE === "true") return true;
  if (!request) return false;

  const forwardedProto = request.headers.get("x-forwarded-proto");
  if (forwardedProto) {
    return forwardedProto.split(",")[0].trim() === "https";
  }

  try {
    return new URL(request.url).protocol === "https:";
  } catch {
    return false;
  }
}

export function getSessionCookieOptions(maxAge: number, secure = false) {
  return {
    name: SESSION_COOKIE_NAME,
    httpOnly: true,
    sameSite: "lax" as const,
    secure,
    path: "/",
    maxAge,
  };
}
