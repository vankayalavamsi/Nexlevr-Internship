import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isStatus } from "@/lib/tracker";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const status = (body as { status?: unknown })?.status;
  if (!isStatus(status)) {
    return NextResponse.json(
      { error: "Unknown status. Use one of: new, reviewing, shortlisted, rejected." },
      { status: 400 },
    );
  }

  try {
    const application = await prisma.application.update({
      where: { id },
      data: { status },
    });
    return NextResponse.json({ application });
  } catch {
    return NextResponse.json({ error: "Application not found." }, { status: 404 });
  }
}
