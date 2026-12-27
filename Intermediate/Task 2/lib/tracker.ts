export const DOMAINS = [
  "AI Engineering",
  "Frontend",
  "Backend",
  "Design",
  "Data",
  "Product",
] as const;

export const STATUSES = ["new", "reviewing", "shortlisted", "rejected"] as const;

export type Domain = (typeof DOMAINS)[number];
export type Status = (typeof STATUSES)[number];

/** Serialized application record as used by pages and the API. */
export interface AppRecord {
  id: string;
  name: string;
  email: string;
  domain: string;
  link: string | null;
  note: string | null;
  status: string;
  createdAt: string;
}

export function isDomain(value: unknown): value is Domain {
  return typeof value === "string" && (DOMAINS as readonly string[]).includes(value);
}

export function isStatus(value: unknown): value is Status {
  return typeof value === "string" && (STATUSES as readonly string[]).includes(value);
}

export function nextStatus(current: string): Status {
  const i = (STATUSES as readonly string[]).indexOf(current);
  return STATUSES[(i + 1) % STATUSES.length] ?? "new";
}

/** Chip styling per status, used by the admin board. */
export const STATUS_STYLE: Record<Status, string> = {
  new: "bg-red/10 text-red border-red/30",
  reviewing: "bg-[#8a6d1f]/10 text-[#8a6d1f] border-[#8a6d1f]/30",
  shortlisted: "bg-[#1d7a4a]/10 text-[#1d7a4a] border-[#1d7a4a]/30",
  rejected: "bg-ink/10 text-ink-soft border-ink/20",
};

export const STATUS_LABEL: Record<Status, string> = {
  new: "New",
  reviewing: "Reviewing",
  shortlisted: "Shortlisted",
  rejected: "Rejected",
};

/** Short public reference, e.g. NLR-4KQ2XA */
export function refFor(id: string): string {
  return `NLR-${id.slice(-6).toUpperCase()}`;
}
