"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";

type Kind = "feature" | "fix" | "breaking";

const RELEASES: { version: string; date: string; kind: Kind; title: string; body: string }[] = [
  { version: "1.4.0", date: "Dec 18", kind: "feature", title: "Tokenized Pro registry", body: "Pro JSON now accepts ?token= or a Bearer header." },
  { version: "1.3.2", date: "Dec 09", kind: "fix", title: "Command palette focus", body: "Escape now closes nested groups before the palette." },
  { version: "1.3.0", date: "Nov 28", kind: "feature", title: "llms.txt index", body: "Agents can discover every block, dependency, and registry URL." },
  { version: "1.2.0", date: "Nov 12", kind: "breaking", title: "Registry item schema", body: "Items now ship file content inline for the shadcn CLI." },
  { version: "1.1.1", date: "Nov 02", kind: "fix", title: "Annual price rounding", body: "ROI calculator rounds currency after conversion, not before." },
];

const FILTERS: Array<Kind | "all"> = ["all", "feature", "fix", "breaking"];

export function ChangelogTimeline() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("all");
  const [open, setOpen] = useState("1.4.0");
  const items = useMemo(
    () => RELEASES.filter((item) => filter === "all" || item.kind === filter),
    [filter],
  );

  return (
    <div className="w-full max-w-xl rounded-[20px] border border-black/10 bg-white p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] dark:border-white/[0.08] dark:bg-[#09090B] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-[0.16em] text-amber-700 dark:text-amber-300">Release notes</p>
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Product changelog</h3>
        </div>
        <span className="rounded-full border border-amber-400/25 px-2 py-0.5 font-mono text-[10px] text-amber-700 dark:text-amber-200">
          {items.length} entries
        </span>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {FILTERS.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setFilter(item)}
            className={`rounded-full px-2.5 py-1 text-xs capitalize ${
              filter === item ? "bg-amber-300 text-amber-950" : "border border-amber-400/20 text-zinc-500"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
      <ol className="relative mt-4 space-y-3 border-l border-amber-400/25 pl-4">
        {items.map((item) => (
          <motion.li key={item.version} layout className="relative">
            <span className={`absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full border ${open === item.version ? "border-amber-300 bg-amber-300" : "border-zinc-300 bg-white dark:border-zinc-600 dark:bg-zinc-950"}`} />
            <button
              type="button"
              onClick={() => setOpen(item.version)}
              className={`w-full rounded-xl px-2 py-1.5 text-left ${open === item.version ? "bg-amber-400/10" : "hover:bg-amber-400/[0.06]"}`}
            >
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-zinc-500">{item.version}</span>
                <span className="text-xs text-zinc-400">{item.date}</span>
                <KindPill kind={item.kind} />
              </div>
              <p className="mt-1 text-sm font-medium text-zinc-900 dark:text-zinc-100">{item.title}</p>
              {open === item.version ? <p className="mt-1 text-xs leading-5 text-zinc-500">{item.body}</p> : null}
            </button>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

function KindPill({ kind }: { kind: Kind }) {
  const tone =
    kind === "feature"
      ? "bg-emerald-400/15 text-emerald-700 dark:text-emerald-300"
      : kind === "breaking"
        ? "bg-rose-400/15 text-rose-700 dark:text-rose-300"
        : "bg-cyan-400/15 text-cyan-700 dark:text-cyan-300";
  return <span className={`rounded-full px-1.5 py-0.5 text-[10px] capitalize ${tone}`}>{kind}</span>;
}

export default ChangelogTimeline;
