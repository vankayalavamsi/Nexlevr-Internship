import Link from "next/link";
import { QUESTS } from "@/lib/quests";
import type { InternSummary } from "@/lib/hq";

function ProgressMeter({ xp, approved }: { xp: number; approved: number }) {
  const pct = Math.round((xp / 1500) * 100);
  return (
    <div className="w-32">
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft">
        <span>{approved}/{QUESTS.length} quests</span>
        <span>{pct}%</span>
      </div>
      <div className="mt-1 h-2 overflow-hidden rounded-full bg-cream-deep">
        <div
          className="h-full rounded-full bg-gradient-to-r from-red-deep via-red to-[#ff6a4d]"
          style={{ width: `${Math.max(pct, 2)}%` }}
        />
      </div>
    </div>
  );
}

export default function InternTable({ interns }: { interns: InternSummary[] }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-line bg-paper">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="border-b border-line bg-cream/60">
            {["Intern", "Domain", "Progress", "XP · Level", "Pending"].map((h) => (
              <th
                key={h}
                scope="col"
                className="px-5 py-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-soft"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {interns.map((intern) => (
            <tr
              key={intern.id}
              className="border-b border-line/70 transition last:border-b-0 hover:bg-cream/40"
            >
              <td className="px-5 py-4">
                <Link
                  href={`/hq/interns/${intern.id}`}
                  className="group block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red"
                >
                  <span className="block text-[15px] font-semibold text-ink underline-offset-4 group-hover:underline">
                    {intern.name}
                  </span>
                  <span className="mt-0.5 block font-mono text-[11px] tracking-wide text-ink-soft">
                    {intern.code}
                  </span>
                </Link>
              </td>
              <td className="px-5 py-4 text-sm text-ink-soft">{intern.domain}</td>
              <td className="px-5 py-4">
                <ProgressMeter xp={intern.xp} approved={intern.approved} />
              </td>
              <td className="px-5 py-4">
                <span className="text-[15px] font-semibold text-ink">{intern.xp}</span>
                <span className="ml-2 rounded-full border border-ink/20 bg-cream px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-soft">
                  Lv {intern.level.index} · {intern.level.name}
                </span>
              </td>
              <td className="px-5 py-4">
                {intern.pending > 0 ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8a6d1f]/30 bg-[#8a6d1f]/10 px-3 py-1 text-[12px] font-semibold text-[#8a6d1f]">
                    <span className="size-1.5 rounded-full bg-[#8a6d1f]" />
                    {intern.pending} awaiting
                  </span>
                ) : (
                  <span className="text-sm text-ink-soft/60">—</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
