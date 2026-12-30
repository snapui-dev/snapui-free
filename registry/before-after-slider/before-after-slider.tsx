"use client";

import { useState } from "react";

function Surface({ tone }: { tone: "before" | "after" }) {
  const after = tone === "after";
  return (
    <div
      className={`absolute inset-0 ${
        after
          ? "bg-[radial-gradient(circle_at_78%_18%,rgba(103,232,249,0.55),transparent_34%),radial-gradient(circle_at_18%_82%,rgba(251,146,60,0.38),transparent_32%),linear-gradient(160deg,#071018,#122033_52%,#0b1220)] text-white"
          : "bg-[#e8eaee] text-zinc-800"
      }`}
    >
      <div className={`absolute inset-5 rounded-[20px] border p-5 ${after ? "border-white/15 bg-white/[0.06] shadow-[0_20px_50px_rgba(0,0,0,0.28)]" : "border-black/10 bg-white"}`}>
        <p className={`font-mono text-[11px] uppercase tracking-[0.16em] ${after ? "text-cyan-200/80" : "text-zinc-500"}`}>
          {after ? "After" : "Before"}
        </p>
        <p className="mt-3 text-3xl font-semibold tracking-[-0.04em]">{after ? "Lit from the inside." : "Flat and quiet."}</p>
        <p className={`mt-2 max-w-sm text-sm leading-6 ${after ? "text-white/70" : "text-zinc-500"}`}>
          {after ? "A product canvas with light, depth, and a live accent." : "A gray panel with no lighting and no focal point."}
        </p>
        <div className="mt-5 grid grid-cols-3 gap-2">
          {["Preview", "Install", "Ship"].map((label) => (
            <div
              key={label}
              className={`rounded-2xl px-3 py-3 text-xs ${
                after ? "border border-cyan-300/20 bg-cyan-300/10 text-cyan-50" : "bg-zinc-100 text-zinc-500"
              }`}
            >
              {label}
            </div>
          ))}
        </div>
        <div
          className={`mt-4 h-14 rounded-2xl ${
            after
              ? "bg-[radial-gradient(circle_at_28%_40%,#67e8f9,transparent_46%),linear-gradient(90deg,#0b1220,#164e63)]"
              : "bg-zinc-200"
          }`}
        />
      </div>
    </div>
  );
}

export function BeforeAfterSlider() {
  const [value, setValue] = useState(52);

  return (
    <div className="w-full max-w-3xl rounded-[28px] border border-zinc-200 bg-white p-5 text-zinc-900 dark:border-white/10 dark:bg-[#0b0d12] dark:text-zinc-100">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">Before / after</p>
      <h2 className="mt-1 text-xl font-semibold tracking-[-0.03em]">Drag to compare the two surfaces.</h2>
      <div className="relative mt-4 h-[320px] overflow-hidden rounded-[24px] border border-zinc-200 dark:border-white/10">
        <Surface tone="after" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - value}% 0 0)` }}>
          <Surface tone="before" />
        </div>
        <div className="absolute inset-y-0 w-0.5 bg-white shadow-[0_0_18px_rgba(255,255,255,0.7)]" style={{ left: `${value}%` }} />
        <div
          className="pointer-events-none absolute top-1/2 grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/70 bg-white text-[10px] font-semibold text-zinc-800 shadow-[0_8px_20px_rgba(0,0,0,0.25)]"
          style={{ left: `${value}%` }}
        >
          ↔
        </div>
        <input
          aria-label="Compare before and after"
          className="absolute inset-0 cursor-ew-resize opacity-0"
          type="range"
          min={8}
          max={92}
          value={value}
          onChange={(event) => setValue(Number(event.target.value))}
        />
      </div>
    </div>
  );
}

export default BeforeAfterSlider;
