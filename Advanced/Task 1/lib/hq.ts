import { DOMAINS } from "@/lib/tracker";
import type { Intern, Review, StaffUser, Submission } from "@prisma/client";
import { levelFor, questById, type Track } from "@/lib/quests";

/** Serialized submission incl. the latest review, as passed to client components. */
export interface SubmissionRecord {
  id: string;
  internId: string;
  questId: string;
  status: "pending" | "approved" | "changes_requested";
  link: string | null;
  note: string | null;
  xpAwarded: number;
  createdAt: string;
  reviewedAt: string | null;
  review: {
    verdict: string;
    feedback: string;
    xp: number;
    reviewer: string;
    createdAt: string;
  } | null;
}

export interface InternSummary {
  id: string;
  code: string;
  name: string;
  email: string;
  domain: string;
  startedAt: string;
  xp: number;
  level: ReturnType<typeof levelFor>;
  pending: number;
  approved: number;
}

export { DOMAINS };

export const TRACKS: Track[] = ["Beginner", "Intermediate", "Advanced"];

export function isTrack(value: unknown): value is Track {
  return typeof value === "string" && TRACKS.includes(value as Track);
}

export const SUB_STATUSES = ["pending", "approved", "changes_requested"] as const;
export type SubStatus = (typeof SUB_STATUSES)[number];

export function isSubStatus(value: unknown): value is SubStatus {
  return typeof value === "string" && (SUB_STATUSES as readonly string[]).includes(value);
}

export const SUB_STATUS_STYLE: Record<SubStatus, string> = {
  pending: "bg-[#8a6d1f]/10 text-[#8a6d1f] border-[#8a6d1f]/30",
  approved: "bg-[#1d7a4a]/10 text-[#1d7a4a] border-[#1d7a4a]/30",
  changes_requested: "bg-red/10 text-red border-red/30",
};

export const SUB_STATUS_LABEL: Record<SubStatus, string> = {
  pending: "Awaiting review",
  approved: "Approved",
  changes_requested: "Changes requested",
};

/** Chip styling per staff role. */
export const ROLE_LABEL: Record<string, string> = {
  lead: "Track lead",
  mentor: "Mentor",
};

/** XP the reviewer intends to award — defaults to the quest's full XP. */
export function clampXp(value: unknown, fallback: number): number {
  const n = typeof value === "number" ? Math.round(value) : Number.NaN;
  if (Number.isNaN(n) || n < 0) return fallback;
  return Math.min(n, 400);
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const isValidEmail = (value: string) => EMAIL_RE.test(value);

const URL_RE = /^https?:\/\/\S+\.\S+/;
export function optionalUrl(value: unknown, errors: Record<string, string>, field = "link"): string | null {
  const raw = typeof value === "string" ? value.trim() : "";
  if (!raw) return null;
  if (raw.length > 300 || !URL_RE.test(raw)) {
    errors[field] = "Paste a full URL starting with http(s)://.";
    return null;
  }
  return raw;
}

export function optionalText(value: unknown, max: number, errors: Record<string, string>, field: string): string | null {
  const raw = typeof value === "string" ? value.trim() : "";
  if (!raw) return null;
  if (raw.length > max) {
    errors[field] = `Keep it under ${max} characters.`;
    return null;
  }
  return raw;
}

export function isQuestId(value: unknown): value is string {
  return typeof value === "string" && questById(value) !== undefined;
}

type SubmissionWithReviews = Submission & {
  reviews: (Review & { reviewer: StaffUser })[];
};

/** Flatten a Prisma submission (with reviews) into the client-facing record. */
export function toSubmissionRecord(s: SubmissionWithReviews): SubmissionRecord {
  const latest = [...s.reviews].sort(
    (a, b) => b.createdAt.getTime() - a.createdAt.getTime(),
  )[0];

  return {
    id: s.id,
    internId: s.internId,
    questId: s.questId,
    status: isSubStatus(s.status) ? s.status : "pending",
    link: s.link,
    note: s.note,
    xpAwarded: s.xpAwarded,
    createdAt: s.createdAt.toISOString(),
    reviewedAt: s.reviewedAt?.toISOString() ?? null,
    review: latest
      ? {
          verdict: latest.verdict,
          feedback: latest.feedback,
          xp: latest.xp,
          reviewer: latest.reviewer.name,
          createdAt: latest.createdAt.toISOString(),
        }
      : null,
  };
}

export function internXp(submissions: Pick<Submission, "xpAwarded">[]): number {
  return submissions.reduce((sum, s) => sum + s.xpAwarded, 0);
}

export type { Intern };
