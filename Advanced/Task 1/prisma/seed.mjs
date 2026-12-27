// Seed the recruiting desk (applications) + Nexlevr HQ (staff, interns,
// submissions, reviews). Idempotent: rows are keyed by fixed `seed-` ids.
// Usage: node prisma/seed.mjs   (add --fresh to wipe existing rows first)
import { PrismaClient } from "@prisma/client";
import { randomBytes, scrypt as scryptCb } from "node:crypto";
import { promisify } from "node:util";

const prisma = new PrismaClient();
const scrypt = promisify(scryptCb);
const DAY = 24 * 60 * 60 * 1000;

// Same format as lib/auth.ts: s1$<saltHex>$<hashHex>
async function hashPassword(password) {
  const salt = randomBytes(16);
  const key = await scrypt(password, salt, 64);
  return `s1$${salt.toString("hex")}$${key.toString("hex")}`;
}

const HOURS = 60 * 60 * 1000;

const APPLICATIONS = [
  {
    name: "Aarav Mehta",
    email: "aarav.mehta@example.com",
    domain: "AI Engineering",
    link: "https://github.com/aaravmehta",
    note: "Shipped a RAG chatbot over a 40k-doc wiki. Would love to build Nexlevr's internal copilots.",
    status: "shortlisted",
    hoursAgo: 52,
  },
  {
    name: "Priya Nair",
    email: "priya.nair@example.com",
    domain: "Design",
    link: "https://www.behance.net/priyanair",
    note: null,
    status: "reviewing",
    hoursAgo: 29,
  },
  {
    name: "Rohan Gupta",
    email: "rohan.gupta@example.com",
    domain: "Frontend",
    link: "https://github.com/rohangupta",
    note: "Rebuilt our college fest site in Next.js — 95+ Lighthouse across the board.",
    status: "new",
    hoursAgo: 9,
  },
  {
    name: "Sana Iqbal",
    email: "sana.iqbal@example.com",
    domain: "Data",
    link: null,
    note: "Built churn dashboards for a local D2C brand. Curious about the learning-track data work.",
    status: "new",
    hoursAgo: 5,
  },
  {
    name: "Dev Patel",
    email: "dev.patel@example.com",
    domain: "Backend",
    link: "https://github.com/devpatel",
    note: null,
    status: "reviewing",
    hoursAgo: 21,
  },
  {
    name: "Meera Krishnan",
    email: "meera.krishnan@example.com",
    domain: "Product",
    link: null,
    note: "Ran user interviews for a campus startup and wrote the PRD that shipped onboarding.",
    status: "shortlisted",
    hoursAgo: 76,
  },
];

// --- Nexlevr HQ -------------------------------------------------------------

const PASSWORD = "nexlevr123";

const STAFF = [
  { id: "seed-staff-aarav", email: "aarav@nexlevr.app", name: "Aarav Shah", role: "lead" },
  { id: "seed-staff-nikita", email: "nikita@nexlevr.app", name: "Nikita Rao", role: "mentor" },
];

const INTERNS = [
  { id: "seed-intern-ishaan", code: "NLR-INT-001", name: "Ishaan Verma", email: "ishaan.verma@example.com", domain: "Frontend", daysAgo: 42 },
  { id: "seed-intern-priya", code: "NLR-INT-002", name: "Priya Nair", email: "priya.nair@example.com", domain: "Design", daysAgo: 21 },
  { id: "seed-intern-rohan", code: "NLR-INT-003", name: "Rohan Gupta", email: "rohan.gupta@example.com", domain: "Frontend", daysAgo: 5 },
];

// status: approved rows carry xp + reviewer; pending rows are left for the
// live demo (review them in the tool and watch XP + levels move).
const SUBMISSIONS = [
  // Ishaan Verma — 5 approved, 1 pending. Approving the pending one → 900 XP → Shipper.
  { id: "seed-sub-i-b1", internId: "seed-intern-ishaan", questId: "beg-1", status: "approved", xp: 100, reviewerId: "seed-staff-aarav", daysAgo: 38, reviewedDaysAgo: 36, link: "https://ishaan.dev/nexlevr-hero", note: "Rebuilt the hero pixel-close to the reference, incl. the skewed wordmark.", feedback: "Spacing and the skew are spot on. Next time ship a mobile menu too." },
  { id: "seed-sub-i-b2", internId: "seed-intern-ishaan", questId: "beg-2", status: "approved", xp: 100, reviewerId: "seed-staff-nikita", daysAgo: 33, reviewedDaysAgo: 31, link: "https://ishaan.dev/bio", note: "Link hub with avatar, six links and a footer.", feedback: "Clean hierarchy. Liked the hover states." },
  { id: "seed-sub-i-b3", internId: "seed-intern-ishaan", questId: "beg-3", status: "approved", xp: 100, reviewerId: "seed-staff-aarav", daysAgo: 28, reviewedDaysAgo: 26, link: "https://ishaan.dev/prompt-log", note: "Seven prompts with what broke and how I fixed it.", feedback: "Honest misses section — exactly what we want from a prompt log." },
  { id: "seed-sub-i-i1", internId: "seed-intern-ishaan", questId: "int-1", status: "approved", xp: 200, reviewerId: "seed-staff-nikita", daysAgo: 20, reviewedDaysAgo: 17, link: "https://ishaan.dev/apply", note: "Application tracker: form, SQLite via Prisma, admin desk by domain.", feedback: "Solid round-trip form → database → desk. Status chips are a nice touch." },
  { id: "seed-sub-i-i2", internId: "seed-intern-ishaan", questId: "int-2", status: "approved", xp: 200, reviewerId: "seed-staff-aarav", daysAgo: 12, reviewedDaysAgo: 10, link: "https://ishaan.dev/verify", note: "Certificate lookup with a JSON registry and an API route.", feedback: "Lookup works, errors are handled. Registry format documented — good." },
  { id: "seed-sub-i-i3", internId: "seed-intern-ishaan", questId: "int-3", status: "pending", daysAgo: 2, link: "https://ishaan.dev/assistant", note: "FAQ-grounded helper on the application page. Answers come from docs/internship-faq.md only — no freelancing.", feedback: null },
  // Priya Nair — 1 approved, 1 pending.
  { id: "seed-sub-p-b1", internId: "seed-intern-priya", questId: "beg-1", status: "approved", xp: 100, reviewerId: "seed-staff-nikita", daysAgo: 17, reviewedDaysAgo: 15, link: "https://priya.design/nexlevr-hero", note: "Hero rebuild with my own type pairing instead of the reference fonts.", feedback: "Brave swap — the pairing works. Watch the CTA contrast on mobile." },
  { id: "seed-sub-p-b2", internId: "seed-intern-priya", questId: "beg-2", status: "pending", daysAgo: 1, link: "https://priya.design/links", note: "Link hub, this time with the reference fonts. Two variants included.", feedback: null },
  // Rohan Gupta — 1 pending, first week.
  { id: "seed-sub-r-b1", internId: "seed-intern-rohan", questId: "beg-1", status: "pending", hoursAgo: 6, link: "https://rohan.build/hero", note: "First pass at the hero — the marquee section is still missing.", feedback: null },
];

if (process.argv.includes("--fresh")) {
  await prisma.review.deleteMany();
  await prisma.submission.deleteMany();
  await prisma.intern.deleteMany();
  await prisma.session.deleteMany();
  await prisma.staffUser.deleteMany();
  await prisma.application.deleteMany();
  console.log("cleared existing rows (applications + HQ)");
}

for (const s of APPLICATIONS) {
  const { hoursAgo, ...data } = s;
  await prisma.application.upsert({
    where: { id: `seed-${data.email.split("@")[0]}` },
    update: {},
    create: { id: `seed-${data.email.split("@")[0]}`, ...data, createdAt: new Date(Date.now() - hoursAgo * HOURS) },
  });
}
console.log(`seeded ${APPLICATIONS.length} applications`);

const passwordHash = await hashPassword(PASSWORD);
for (const staff of STAFF) {
  await prisma.staffUser.upsert({
    where: { id: staff.id },
    update: {},
    create: { ...staff, passwordHash },
  });
}
console.log(`seeded ${STAFF.length} staff accounts (password: ${PASSWORD})`);

for (const intern of INTERNS) {
  const { daysAgo, ...data } = intern;
  await prisma.intern.upsert({
    where: { id: intern.id },
    update: {},
    create: { ...data, startedAt: new Date(Date.now() - daysAgo * DAY) },
  });
}
console.log(`seeded ${INTERNS.length} interns`);

for (const s of SUBMISSIONS) {
  const created = new Date(Date.now() - (s.daysAgo !== undefined ? s.daysAgo * DAY : (s.hoursAgo ?? 0) * HOURS));
  const base = {
    internId: s.internId,
    questId: s.questId,
    link: s.link,
    note: s.note,
    status: s.status,
    createdAt: created,
  };
  const data = s.status === "approved"
    ? { ...base, xpAwarded: s.xp, reviewedAt: new Date(Date.now() - (s.reviewedDaysAgo ?? 0) * DAY) }
    : base;
  await prisma.submission.upsert({ where: { id: s.id }, update: {}, create: { id: s.id, ...data } });
  if (s.status === "approved") {
    await prisma.review.upsert({
      where: { id: `seed-rev-${s.id}` },
      update: {},
      create: {
        id: `seed-rev-${s.id}`,
        submissionId: s.id,
        reviewerId: s.reviewerId,
        verdict: "approved",
        feedback: s.feedback,
        xp: s.xp,
        createdAt: new Date(Date.now() - (s.reviewedDaysAgo ?? 0) * DAY),
      },
    });
  }
}
console.log(`seeded ${SUBMISSIONS.length} submissions (+ approved reviews)`);

await prisma.$disconnect();
