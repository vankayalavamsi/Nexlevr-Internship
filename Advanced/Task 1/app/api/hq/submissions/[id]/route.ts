import { NextResponse } from "next/server";
import { requireApiUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { clampXp, optionalText } from "@/lib/hq";
import { questById } from "@/lib/quests";

/**
 * Review a submission: approve (award XP, default = quest XP) or request
 * changes. Both write a Review row, so the full history stays on record.
 */
export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const user = await requireApiUser();
  if (!user) {
    return NextResponse.json({ error: "Sign in first." }, { status: 401 });
  }

  const { id } = await params;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const data = (body ?? {}) as Record<string, unknown>;
  const action = data.action;

  if (action !== "approve" && action !== "request_changes") {
    return NextResponse.json(
      { error: "Unknown action — use approve or request_changes." },
      { status: 400 },
    );
  }

  const errors: Record<string, string> = {};
  const feedback = optionalText(data.feedback, 600, errors, "feedback");
  if (!feedback || feedback.length < 10) {
    errors.feedback = "Leave at least 10 characters of feedback for the intern.";
  }
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ error: "Validation failed.", errors }, { status: 400 });
  }

  const submission = await prisma.submission.findUnique({ where: { id } });
  if (!submission) {
    return NextResponse.json({ error: "Submission not found." }, { status: 404 });
  }
  if (submission.status === "approved" && action === "approve") {
    return NextResponse.json(
      { error: "Already approved — record a new submission to re-review." },
      { status: 409 },
    );
  }

  const quest = questById(submission.questId);
  const fallbackXp = quest?.xp ?? 0;
  const verdict = action === "approve" ? "approved" : "changes_requested";
  const xp = action === "approve" ? clampXp(data.xp, fallbackXp) : 0;
  const now = new Date();

  const [updated] = await prisma.$transaction([
    prisma.submission.update({
      where: { id },
      data: { status: verdict, xpAwarded: xp, reviewedAt: now },
    }),
    prisma.review.create({
      data: {
        submissionId: id,
        reviewerId: user.id,
        verdict,
        feedback: feedback as string,
        xp,
      },
    }),
  ]);

  return NextResponse.json({ submission: updated });
}
