/**
 * Shared cookie name — kept dependency-free so the Edge middleware can
 * import it without pulling Node built-ins or the Prisma client.
 */
export const SESSION_COOKIE = "hq_session";
