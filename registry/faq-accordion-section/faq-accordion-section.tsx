"use client";

import { useState } from "react";

const ITEMS = [
  { q: "What do I get?", a: "A catalog of interactive React blocks with live playgrounds and a shadcn registry." },
  { q: "How do Pro installs work?", a: "Pro registry JSON needs a token. Free items stay public." },
  { q: "Can an agent install blocks?", a: "Yes. /llms.txt lists every slug, dependency, and registry URL." },
];

export function FaqAccordionSection() {
  const [open, setOpen] = useState(ITEMS[0].q);

  return (
    <div className="w-full max-w-2xl rounded-[28px] border border-zinc-200 bg-white p-5 text-zinc-900 dark:border-white/10 dark:bg-[#0b0d12] dark:text-zinc-100">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">FAQ</p>
      <h2 className="mt-1 text-xl font-semibold tracking-[-0.03em]">Answers that open one at a time.</h2>
      <div className="mt-4 space-y-2">
        {ITEMS.map((item) => {
          const active = open === item.q;
          return (
            <div key={item.q} className="rounded-2xl border border-zinc-200 dark:border-white/10">
              <button type="button" onClick={() => setOpen(active ? "" : item.q)} className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium">
                {item.q}
                <span className="text-zinc-400">{active ? "–" : "+"}</span>
              </button>
              {active ? <p className="px-4 pb-3 text-sm leading-6 text-zinc-500">{item.a}</p> : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default FaqAccordionSection;
