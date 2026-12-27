import { NextResponse } from "next/server";
import registry from "@/data/certificates.json";

/**
 * Certificate lookup — mirrors the way nexlevr.app/verify works:
 * GET /api/verify?id=NEX2600001  →  { found: true, name, id, track, issued }
 *                                 |  { found: false }
 * A digits-only ID is treated as the full code without its "NEX" prefix,
 * the same way the official page normalizes input.
 */
export async function GET(request: Request) {
  const raw = new URL(request.url).searchParams.get("id")?.trim() ?? "";

  if (!raw) {
    return NextResponse.json({ found: false, error: "missing-id" });
  }

  // "2600001" → "NEX2600001"; tolerate dashes/spaces inside the full code.
  const normalized = /^\d+$/.test(raw)
    ? `NEX${raw}`
    : raw.toUpperCase().replace(/[\s_-]/g, "");

  const record = registry.find((c) => c.id.toUpperCase() === normalized);

  if (!record) {
    return NextResponse.json({ found: false });
  }

  return NextResponse.json({
    found: true,
    id: record.id,
    name: record.name,
    track: record.track,
    issued: record.issued,
  });
}
