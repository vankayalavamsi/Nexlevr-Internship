import { NextResponse } from "next/server";
import { requireApiUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { isValidEmail } from "@/lib/hq";
import { isDomain } from "@/lib/tracker";

async function nextInternCode(): Promise<string> {
  const count = await prisma.intern.count();
  for (let attempt = 0; attempt < 5; attempt++) {
    const suffix = count + 1 + attempt;
    const code = `NLR-INT-${String(suffix).padStart(3, "0")}`;
    const clash = await prisma.intern.findUnique({ where: { code } });
    if (!clash) return code;
  }
  return `NLR-INT-${Date.now().toString(36).toUpperCase().slice(-5)}`;
}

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

  const name = typeof data.name === "string" ? data.name.trim() : "";
  if (name.length < 2 || name.length > 80) {
    errors.name = "Intern name (2–80 characters).";
  }

  const email = typeof data.email === "string" ? data.email.trim().toLowerCase() : "";
  if (email.length < 5 || email.length > 120 || !isValidEmail(email)) {
    errors.email = "Enter a valid email address.";
  }

  const domain = data.domain;
  if (!isDomain(domain)) {
    errors.domain = "Pick the intern's domain.";
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ error: "Validation failed.", errors }, { status: 400 });
  }

  const clash = await prisma.intern.findUnique({ where: { email } });
  if (clash) {
    return NextResponse.json(
      { error: "Validation failed.", errors: { email: "This email is already onboarded." } },
      { status: 400 },
    );
  }

  const code = await nextInternCode();
  const intern = await prisma.intern.create({
    // isDomain() above guarantees a valid domain when no errors were returned.
    data: { code, name, email, domain: domain as string },
  });

  return NextResponse.json({ intern }, { status: 201 });
}
