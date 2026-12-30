"use client";

import { useRef, useState } from "react";

export function SlideToConfirm() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [x, setX] = useState(0);
  const [done, setDone] = useState(false);
  const dragging = useRef(false);
  const xRef = useRef(0);

  function maxX() {
    const track = trackRef.current;
    return track ? Math.max(0, track.clientWidth - 52) : 0;
  }

  function move(clientX: number) {
    const track = trackRef.current;
    if (!track || done) return;
    const rect = track.getBoundingClientRect();
    const next = Math.min(maxX(), Math.max(0, clientX - rect.left - 26));
    xRef.current = next;
    setX(next);
  }

  function release() {
    dragging.current = false;
    if (xRef.current >= maxX() * 0.88) {
      xRef.current = maxX();
      setX(maxX());
      setDone(true);
    } else {
      xRef.current = 0;
      setX(0);
    }
  }

  return (
    <div className="grid min-h-[260px] w-full max-w-xl place-items-center rounded-[28px] border border-zinc-200 bg-white p-6 text-zinc-900 dark:border-white/10 dark:bg-[#0b0d12] dark:text-zinc-100">
      <div className="w-full max-w-sm">
        <p className="text-center font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">Confirm</p>
        <h2 className="mt-2 text-center text-xl font-semibold tracking-[-0.03em]">{done ? "License unlocked." : "Slide to unlock Pro."}</h2>
        <div
          ref={trackRef}
          className="relative mt-5 h-14 rounded-full border border-zinc-200 bg-zinc-50 dark:border-white/10 dark:bg-white/[0.04]"
        >
          <p className="pointer-events-none absolute inset-0 grid place-items-center text-xs text-zinc-500">{done ? "Confirmed" : "Slide to confirm"}</p>
          <button
            type="button"
            aria-label="Slide to confirm"
            className="absolute top-1 grid h-12 w-12 place-items-center rounded-full bg-zinc-900 text-white dark:bg-white dark:text-[#1a0b08]"
            style={{ transform: `translateX(${x}px)` }}
            onPointerDown={(event) => {
              dragging.current = true;
              event.currentTarget.setPointerCapture(event.pointerId);
            }}
            onPointerMove={(event) => {
              if (dragging.current) move(event.clientX);
            }}
            onPointerUp={release}
            onPointerCancel={release}
          >
            {done ? "✓" : "→"}
          </button>
        </div>
        {done ? (
          <button
            type="button"
            onClick={() => {
              setDone(false);
              xRef.current = 0;
              setX(0);
            }}
            className="mx-auto mt-4 block text-xs text-zinc-500"
          >
            Reset
          </button>
        ) : null}
      </div>
    </div>
  );
}

export default SlideToConfirm;
