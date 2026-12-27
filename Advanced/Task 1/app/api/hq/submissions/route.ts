import { NextResponse } from "next/server";
import { requireApiUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { isQuestId, optionalText, optionalUrl } from "@/lib/hq";

/**
 * Record a submission on behalf of an intern (they post work on Discord or
 * email; staff logs it here). If the quest was already submitted, the new
 * entry resets the round-trip: status back to pending, XP cleared, history
 * kept in Review rows.
 */
export async function POST(request: Request) {
  const user = await requireApiUser();
  if (!user) {
    return NextResponse.json({ error: "Sign in first." }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const data = (body ?? {}) as Record<string, unknown>;
  const errors: Record<string, string> = {};

  const internId = typeof data.internId === "string" ? data.internId : "";
  if (!internId) errors.internId = "Missing intern.";

  const questId = data.questId;
  if (!isQuestId(questId)) {
    errors.questId = "Pick a quest from the catalog.";
  }

  const link = "link" in data ? optionalUrl(data.link, errors) : null;
  const note = "note" in data ? optionalText(data.note, 600, errors, "note") : null;

  if (Object.keys(errors).length > 0 || !internId || !isQuestId(questId)) {
    return NextResponse.json({ error: "Validation failed.", errors }, { status: 400 });
  }

  const intern = await prisma.intern.findUnique({ where: { id: internId } });
  if (!intern) {
    return NextResponse.json({ error: "Intern not found." }, { status: 404 });
  }

  const existing = await prisma.submission.findUnique({
    where: { internId_questId: { internId, questId } },
  });

  const submission = existing
    ? await prisma.submission.update({
        where: { id: existing.id },
        data: {
          link,
          note,
          status: "pending",
          xpAwarded: 0,
          reviewedAt: null,
        },
      })
    : await prisma.submission.create({
        data: { internId, questId, link, note, status: "pending" },
      });

  return NextResponse.json({ submission }, { status: existing ? 200 : 201 });
}
