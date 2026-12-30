"use client";

import { useState } from "react";
import { motion } from "motion/react";

export function ShimmerCta() {
  const [label, setLabel] = useState("Get lifetime access");

  return (
    <div className="grid min-h-[300px] w-full max-w-xl place-items-center rounded-[28px] border border-zinc-200 bg-white p-8 text-zinc-900 dark:border-white/10 dark:bg-[#0b0d12] dark:text-zinc-100">
      <div className="text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">Shimmer CTA</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em]">A highlight that keeps moving.</h2>
        <p className="mt-2 text-sm text-zinc-500">Use it on pricing, waitlists, and launch heroes.</p>
        <button
          type="button"
          onClick={() => setLabel((value) => (value === "Get lifetime access" ? "Added to checkout" : "Get lifetime access"))}
          className="relative mt-8 overflow-hidden rounded-full bg-zinc-900 px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_40px_rgba(0,0,0,0.18)] dark:bg-white dark:text-[#1a0b08]"
        >
          <motion.span
            aria-hidden
            className="absolute inset-y-0 w-20 bg-gradient-to-r from-transparent via-white/55 to-transparent dark:via-black/15"
            animate={{ x: ["-140%", "320%"] }}
            transition={{ duration: 2.1, repeat: Infinity, ease: "linear" }}
          />
          <span className="relative">{label}</span>
        </button>
      </div>
    </div>
  );
}

export default ShimmerCta;
