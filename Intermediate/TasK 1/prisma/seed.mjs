// Seed the recruiting desk with demo applications.
// Usage: node prisma/seed.mjs   (add --fresh to wipe existing rows first)
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const HOURS = 60 * 60 * 1000;

const SAMPLES = [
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

if (process.argv.includes("--fresh")) {
  await prisma.application.deleteMany();
  console.log("cleared existing applications");
}

for (const s of SAMPLES) {
  const { hoursAgo, ...data } = s;
  await prisma.application.upsert({
    where: { id: `seed-${data.email.split("@")[0]}` },
    update: {},
    create: { id: `seed-${data.email.split("@")[0]}`, ...data, createdAt: new Date(Date.now() - hoursAgo * HOURS) },
  });
}

console.log(`seeded ${SAMPLES.length} applications`);
await prisma.$disconnect();
