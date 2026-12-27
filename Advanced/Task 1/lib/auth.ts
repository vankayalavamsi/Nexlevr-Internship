import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  randomBytes,
  scrypt as scryptCb,
  timingSafeEqual,
} from "node:crypto";
import { promisify } from "node:util";
import { prisma } from "@/lib/prisma";
import { SESSION_COOKIE } from "@/lib/session-cookie";

const scrypt = promisify(scryptCb) as (
  password: string,
  salt: Buffer,
  keylen: number,
) => Promise<Buffer>;

export { SESSION_COOKIE };
const SESSION_DAYS = 7;
const KEY_LEN = 64;

/**
 * Password format: s1$<saltHex>$<hashHex> — scrypt with a random 16-byte salt.
 * prisma/seed.mjs replicates this format for demo staff accounts.
 */
export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16);
  const key = await scrypt(password, salt, KEY_LEN);
  return `s1$${salt.toString("hex")}$${key.toString("hex")}`;
}

export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const [tag, saltHex, hashHex] = stored.split("$");
  if (tag !== "s1" || !saltHex || !hashHex) return false;
  const key = await scrypt(password, Buffer.from(saltHex, "hex"), KEY_LEN);
  const expected = Buffer.from(hashHex, "hex");
  return key.length === expected.length && timingSafeEqual(key, expected);
}

export async function createSession(userId: string) {
  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000);
  await prisma.session.create({ data: { token, userId, expiresAt } });
  return { token, expiresAt };
}

export async function destroySession(token: string) {
  await prisma.session.deleteMany({ where: { token } });
}

/** Resolve the signed-in staff user from the session cookie, or null. */
export async function getSessionUser() {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (!token) return null;

  const session = await prisma.session.findUnique({
    where: { token },
    include: { user: true },
  });
  if (!session) return null;
  if (session.expiresAt < new Date()) {
    await destroySession(token);
    return null;
  }
  return session.user;
}

/** Server-component guard: redirect to the sign-in page when there is no session. */
export async function requireUser() {
  const user = await getSessionUser();
  if (!user) redirect("/hq/login");
  return user;
}

/** API-route guard: throws a Response-friendly result instead of redirecting. */
export async function requireApiUser() {
  const user = await getSessionUser();
  return user;
}
