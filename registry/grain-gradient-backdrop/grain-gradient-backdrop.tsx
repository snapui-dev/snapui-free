"use client";

import { lazy, Suspense, useEffect, useRef, useState } from "react";

const GrainGradient = lazy(() =>
  import("@paper-design/shaders-react").then((mod) => ({ default: mod.GrainGradient })),
);

const PALETTES = [
  { id: "ink", colors: ["#111827", "#67e8f9", "#f8fafc", "#334155"] },
  { id: "clay", colors: ["#1c1917", "#fb7185", "#fdba74", "#7f1d1d"] },
  { id: "moss", colors: ["#052e16", "#86efac", "#fef9c3", "#14532d"] },
] as const;

function useStageLive() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(true);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener("change", sync);
    const node = ref.current;
    if (!node) return () => media.removeEventListener("change", sync);
    const io = new IntersectionObserver(([entry]) => setVisible(Boolean(entry?.isIntersecting)), { rootMargin: "60px" });
    io.observe(node);
    return () => {
      media.removeEventListener("change", sync);
      io.disconnect();
    };
  }, []);
  return { ref, live: visible && !reduced };
}

export function GrainGradientBackdrop() {
  const { ref, live } = useStageLive();
  const [palette, setPalette] = useState<(typeof PALETTES)[number]["id"]>("ink");
  const [speed, setSpeed] = useState(0.4);
  const [intensity, setIntensity] = useState(0.55);
  const colors = PALETTES.find((item) => item.id === palette)?.colors ?? PALETTES[0].colors;

  return (
    <div ref={ref} className="relative min-h-[400px] w-full max-w-3xl overflow-hidden rounded-[28px] border border-white/10 text-white">
      <Suspense fallback={<div className="absolute inset-0 bg-[linear-gradient(135deg,#111827,#0f172a_40%,#164e63)]" />}>
        <GrainGradient
          colorBack="#050507"
          colors={[...colors]}
          softness={0.65}
          intensity={intensity}
          noise={0.35 + intensity * 0.3}
          speed={live ? speed : 0}
          shape="wave"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
        />
      </Suspense>
      <div className="relative flex min-h-[400px] flex-col justify-between p-6">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/70">Free backdrop</p>
          <h2 className="mt-3 max-w-md text-4xl font-semibold tracking-[-0.04em]">Grain that keeps a quiet page alive.</h2>
        </div>
        <div className="rounded-2xl border border-white/15 bg-black/35 p-4 backdrop-blur-md">
          <div className="flex gap-2">
            {PALETTES.map((item) => (
              <button key={item.id} type="button" onClick={() => setPalette(item.id)} className={`rounded-full px-3 py-1 text-xs capitalize ${palette === item.id ? "bg-white text-black" : "border border-white/20"}`}>
                {item.id}
              </button>
            ))}
          </div>
          <label className="mt-3 block text-xs">
            Speed {speed.toFixed(2)}
            <input className="mt-1 w-full" type="range" min={0} max={1.2} step={0.05} value={speed} onChange={(event) => setSpeed(Number(event.target.value))} />
          </label>
          <label className="mt-2 block text-xs">
            Intensity {intensity.toFixed(2)}
            <input className="mt-1 w-full" type="range" min={0.15} max={1} step={0.05} value={intensity} onChange={(event) => setIntensity(Number(event.target.value))} />
          </label>
        </div>
      </div>
    </div>
  );
}

export default GrainGradientBackdrop;
