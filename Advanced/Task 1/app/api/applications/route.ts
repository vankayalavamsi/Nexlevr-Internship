import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isDomain } from "@/lib/tracker";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function GET() {
  const applications = await prisma.application.findMany({
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json({ applications });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const data = (body ?? {}) as Record<string, unknown>;
  const errors: Record<string, string> = {};

  const name = typeof data.name === "string" ? data.name.trim() : "";
  if (name.length < 2 || name.length > 80) {
    errors.name = "Tell us your name (2–80 characters).";
  }

  const email = typeof data.email === "string" ? data.email.trim().toLowerCase() : "";
  if (email.length < 5 || email.length > 120 || !EMAIL_RE.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  const domain = data.domain;
  if (!isDomain(domain)) {
    errors.domain = "Pick the domain you are applying for.";
  }

  const linkRaw = typeof data.link === "string" ? data.link.trim() : "";
  let link: string | null = null;
  if (linkRaw) {
    if (linkRaw.length > 300 || !/^https?:\/\/\S+\.\S+/.test(linkRaw)) {
      errors.link = "Paste a full URL starting with http(s)://.";
    } else {
      link = linkRaw;
    }
  }

  const noteRaw = typeof data.note === "string" ? data.note.trim() : "";
  let note: string | null = null;
  if (noteRaw) {
    if (noteRaw.length > 600) {
      errors.note = "Keep the note under 600 characters.";
    } else {
      note = noteRaw;
    }
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ error: "Validation failed.", errors }, { status: 400 });
  }

  const application = await prisma.application.create({
    // isDomain() above guarantees a valid domain when no errors were returned.
    data: { name, email, domain: domain as string, link, note, status: "new" },
  });

  return NextResponse.json({ application }, { status: 201 });
}
