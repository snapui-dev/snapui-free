"use client";

import { useState } from "react";
import { motion } from "motion/react";

const LINKS = ["Blocks", "Pricing", "Blog", "License"] as const;

const COPY: Record<(typeof LINKS)[number], string> = {
  Blocks: "104 playgrounds with live miniatures and a shadcn registry.",
  Pricing: "Free stays free. Pro and Team unlock the full catalog.",
  Blog: "Registry notes, agent UI, and craft writeups.",
  License: "MIT free blocks and commercial Pro terms.",
};

export function FloatingPillNavbar() {
  const [active, setActive] = useState<(typeof LINKS)[number]>("Blocks");

  return (
    <div className="grid min-h-[280px] w-full max-w-2xl place-items-center rounded-[28px] border border-zinc-200 bg-[radial-gradient(circle_at_50%_0%,rgba(103,232,249,0.16),transparent_42%),#f8fafc] p-6 text-zinc-900 dark:border-white/10 dark:bg-[radial-gradient(circle_at_50%_0%,rgba(103,232,249,0.12),transparent_42%),#07070c] dark:text-zinc-100">
      <div className="w-full">
        <div className="mx-auto flex w-fit items-center gap-1 rounded-full border border-zinc-200 bg-white/90 p-1 shadow-[0_16px_40px_rgba(0,0,0,0.08)] backdrop-blur dark:border-white/10 dark:bg-black/50">
          <span className="px-3 text-xs font-semibold">SnapUI</span>
          {LINKS.map((link) => (
            <button key={link} type="button" onClick={() => setActive(link)} className="relative rounded-full px-3 py-1.5 text-xs">
              {active === link ? <motion.span layoutId="snap-pill-nav" className="absolute inset-0 rounded-full bg-zinc-900 dark:bg-white" transition={{ type: "spring", stiffness: 380, damping: 30 }} /> : null}
              <span className={`relative ${active === link ? "text-white dark:text-[#1a0b08]" : "text-zinc-500"}`}>{link}</span>
            </button>
          ))}
        </div>
        <div className="mx-auto mt-6 max-w-md rounded-[24px] border border-zinc-200 bg-white/80 p-4 text-center dark:border-white/10 dark:bg-white/[0.03]">
          <p className="text-sm font-semibold">{active}</p>
          <p className="mt-2 text-sm leading-6 text-zinc-500">{COPY[active]}</p>
        </div>
      </div>
    </div>
  );
}

export default FloatingPillNavbar;
