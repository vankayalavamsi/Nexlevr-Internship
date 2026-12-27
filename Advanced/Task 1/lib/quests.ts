/**
 * The Nexlevr quest catalog, exactly as it appears on the platform tracks.
 * The internal tool reads this static catalog; per-intern state (submissions,
 * reviews, XP) lives in the database. `id` is the key used by Submission.questId.
 */

export type Track = "Beginner" | "Intermediate" | "Advanced";

export interface Quest {
  id: string;
  track: Track;
  title: string;
  xp: number;
  brief: string;
}

export const QUESTS: Quest[] = [
  {
    id: "beg-1",
    track: "Beginner",
    title: "Hero page rebuild",
    xp: 100,
    brief: "Rebuild the Nexlevr landing hero from the reference shot.",
  },
  {
    id: "beg-2",
    track: "Beginner",
    title: "Link-in-bio page",
    xp: 100,
    brief: "Ship a personal link hub and publish it.",
  },
  {
    id: "beg-3",
    track: "Beginner",
    title: "Prompt log",
    xp: 100,
    brief: "Publish a one-page log of the prompts behind your work.",
  },
  {
    id: "int-1",
    track: "Intermediate",
    title: "Internship application tracker",
    xp: 200,
    brief: "Application form, database and an internal recruiting desk.",
  },
  {
    id: "int-2",
    track: "Intermediate",
    title: "Certificate lookup",
    xp: 200,
    brief: "Public page where anyone can verify a Nexlevr certificate.",
  },
  {
    id: "int-3",
    track: "Intermediate",
    title: "AI internship helper",
    xp: 200,
    brief: "FAQ-grounded assistant that answers applicant questions.",
  },
  {
    id: "adv-1",
    track: "Advanced",
    title: "Nexlevr internal tool",
    xp: 300,
    brief: "This tool — task submissions, reviews and progress per intern, with sign-in, a database and deployment.",
  },
  {
    id: "adv-2",
    track: "Advanced",
    title: "Speed and accessibility audit",
    xp: 300,
    brief: "Audit Core Web Vitals and accessibility, then fix what you find.",
  },
];

export const TRACK_ORDER: Track[] = ["Beginner", "Intermediate", "Advanced"];

export function questsByTrack(track: Track): Quest[] {
  return QUESTS.filter((q) => q.track === track);
}

export function questById(id: string): Quest | undefined {
  return QUESTS.find((q) => q.id === id);
}

export const TOTAL_XP = QUESTS.reduce((sum, q) => sum + q.xp, 0); // 1500

/**
 * Levels mirror the platform card: Level 3 Shipper at 800 XP, 300 XP to Pro.
 */
export const LEVELS = [
  { name: "Rookie", min: 0 },
  { name: "Builder", min: 300 },
  { name: "Shipper", min: 800 },
  { name: "Pro", min: 1100 },
] as const;

export interface LevelInfo {
  index: number; // 1-based, matches the platform "LEVEL n"
  name: string;
  min: number;
  next: { name: string; at: number; remaining: number } | null;
}

export function levelFor(xp: number): LevelInfo {
  let idx = 0;
  for (let i = 0; i < LEVELS.length; i++) {
    if (xp >= LEVELS[i].min) idx = i;
  }
  const level = LEVELS[idx];
  const next = LEVELS[idx + 1];
  return {
    index: idx + 1,
    name: level.name,
    min: level.min,
    next: next ? { name: next.name, at: next.min, remaining: next.min - xp } : null,
  };
}
