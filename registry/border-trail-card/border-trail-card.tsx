"use client";

import { useState } from "react";
import { motion } from "motion/react";

export function BorderTrailCard() {
  const [annual, setAnnual] = useState(true);
  const price = annual ? 49 : 7;

  return (
    <div className="w-full max-w-md">
      <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#0b0d12] p-[1px] text-zinc-100">
        <motion.div
          aria-hidden
          className="absolute h-24 w-24 rounded-full bg-[radial-gradient(circle,rgba(103,232,249,0.95),transparent_68%)]"
          animate={{ offsetDistance: ["0%", "100%"] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "linear" }}
          style={{ offsetPath: "rect(0 auto auto 0 round 28px)", offsetRotate: "0deg" }}
        />
        <div className="relative rounded-[27px] bg-[#0b0d12] p-6">
          <div className="flex items-center justify-between">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-cyan-200/80">Pro Lifetime</p>
            <button type="button" onClick={() => setAnnual((value) => !value)} className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-zinc-300">
              {annual ? "Annual view" : "Monthly view"}
            </button>
          </div>
          <p className="mt-4 text-5xl font-semibold tracking-[-0.05em]">${price}</p>
          <p className="mt-2 text-sm leading-6 text-zinc-400">A luminous trail rides the border while the plan stays readable.</p>
          <ul className="mt-5 space-y-2 text-sm text-zinc-300">
            <li>All catalog blocks</li>
            <li>Private registry token</li>
            <li>Commercial lifetime license</li>
          </ul>
          <button type="button" className="mt-6 w-full rounded-full bg-white py-2.5 text-sm font-semibold text-[#1a0b08]">
            Get lifetime access
          </button>
        </div>
      </div>
    </div>
  );
}

export default BorderTrailCard;
