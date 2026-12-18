import { createHmac, timingSafeEqual } from "node:crypto";

import { cookies } from "next/headers";

const USERNAME = "lokman";
const PASSWORD = "lokman123";
const COOKIE = "bg_admin";
const SECRET = "bg-yapi-yerel-oturum";
const MAX_AGE_SECONDS = 60 * 60 * 12;

function sign(payload: string): string {
  return createHmac("sha256", SECRET).update(payload).digest("hex");
}

function safeEqual(left: string, right: string): boolean {
  const a = Buffer.from(left);
  const b = Buffer.from(right);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export function credentialsMatch(username: string, password: string): boolean {
  return safeEqual(username, USERNAME) && safeEqual(password, PASSWORD);
}

export function createSessionToken(): string {
  const exp = Date.now() + MAX_AGE_SECONDS * 1000;
  const payload = `lokman.${exp}`;
  return `${payload}.${sign(payload)}`;
}

export function sessionIsValid(token: string | undefined): boolean {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [user, exp, signature] = parts;
  if (user !== "lokman") return false;
  if (!/^\d+$/.test(exp) || Number(exp) < Date.now()) return false;
  return safeEqual(signature, sign(`${user}.${exp}`));
}

export async function isAdmin(): Promise<boolean> {
  const jar = await cookies();
  return sessionIsValid(jar.get(COOKIE)?.value);
}

export const ADMIN_COOKIE = COOKIE;
export const ADMIN_COOKIE_MAX_AGE = MAX_AGE_SECONDS;
