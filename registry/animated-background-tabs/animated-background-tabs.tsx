"use client";

import { useState } from "react";
import { motion } from "motion/react";

const TABS = [
  { id: "preview", label: "Preview", body: "Open the playground and try the live controls." },
  { id: "code", label: "Code", body: "Copy the TSX and keep the interaction intact." },
  { id: "cli", label: "CLI", body: "Install with the shadcn registry URL." },
  { id: "prompt", label: "AI prompt", body: "Point the agent at /llms.txt, then install." },
];

export function AnimatedBackgroundTabs() {
  const [active, setActive] = useState("preview");
  const current = TABS.find((tab) => tab.id === active) ?? TABS[0];

  return (
    <div className="w-full max-w-2xl rounded-[28px] border border-zinc-200 bg-white p-6 text-zinc-900 dark:border-white/10 dark:bg-[#0b0d12] dark:text-zinc-100">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">Animated tabs</p>
      <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em]">The highlight slides with the selection.</h2>
      <div className="relative mt-5 flex flex-wrap gap-1 rounded-full border border-zinc-200 bg-zinc-50 p-1 dark:border-white/10 dark:bg-white/[0.03]">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActive(tab.id)}
            className={`relative rounded-full px-3 py-1.5 text-sm ${active === tab.id ? "text-white dark:text-[#1a0b08]" : "text-zinc-500"}`}
          >
            {active === tab.id ? (
              <motion.span layoutId="snap-tab-pill" className="absolute inset-0 rounded-full bg-zinc-900 dark:bg-white" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
            ) : null}
            <span className="relative">{tab.label}</span>
          </button>
        ))}
      </div>
      <p className="mt-5 text-sm leading-6 text-zinc-500">{current.body}</p>
    </div>
  );
}

export default AnimatedBackgroundTabs;
