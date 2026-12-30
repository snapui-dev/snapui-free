"use client";

import { useId, useMemo, useState } from "react";
import { motion } from "motion/react";

const SERIES = {
  "7d": [18, 22, 19, 28, 31, 29, 36],
  "30d": [12, 14, 13, 18, 17, 21, 24, 22, 27, 31, 29, 34],
  "90d": [8, 9, 11, 10, 14, 16, 15, 19, 22, 21, 26, 30],
} as const;

type Range = keyof typeof SERIES;

const CARD =
  "rounded-[20px] border border-black/10 bg-white shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] dark:border-white/[0.08] dark:bg-[#101014] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]";

export function KpiBento() {
  const [range, setRange] = useState<Range>("30d");
  const [hover, setHover] = useState<number | null>(null);
  const chartId = useId().replace(/:/g, "");
  const points = SERIES[range];
  const path = useMemo(() => sparkPath(points, 240, 64), [points]);
  const area = useMemo(() => `${path} L240 64 L0 64 Z`, [path]);
  const latest = points[points.length - 1] ?? 0;
  const first = points[0] ?? 1;
  const delta = Math.round(((latest - first) / first) * 100);

  return (
    <div className="grid w-full max-w-2xl gap-3 sm:grid-cols-3">
      <div className={`${CARD} p-4 sm:col-span-2`}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-300">Net revenue</p>
            <p className="mt-1 font-mono text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
              ${(latest * 420).toLocaleString()}
            </p>
          </div>
          <div className="flex rounded-full border border-emerald-400/20 p-0.5">
            {(Object.keys(SERIES) as Range[]).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setRange(item)}
                className={`rounded-full px-2 py-1 text-xs ${range === item ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-950" : "text-zinc-500"}`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
        <svg viewBox="0 0 240 64" className="mt-4 h-20 w-full" onMouseLeave={() => setHover(null)}>
          <defs>
            <linearGradient id={`${chartId}-area`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#34d399" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.02" />
            </linearGradient>
            <linearGradient id={`${chartId}-line`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#67e8f9" />
              <stop offset="100%" stopColor="#34d399" />
            </linearGradient>
          </defs>
          <path d={area} fill={`url(#${chartId}-area)`} />
          <motion.path
            d={path}
            fill="none"
            stroke={`url(#${chartId}-line)`}
            strokeWidth="2.25"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6 }}
          />
          {points.map((value, index) => {
            const x = (index / (points.length - 1)) * 240;
            const y = 64 - ((value - Math.min(...points)) / (Math.max(...points) - Math.min(...points) || 1)) * 52 - 6;
            return (
              <circle
                key={`${range}-${index}`}
                cx={x}
                cy={y}
                r={hover === index ? 4.5 : 2.5}
                className="cursor-pointer fill-cyan-300"
                onMouseEnter={() => setHover(index)}
              />
            );
          })}
        </svg>
        <p className="text-xs text-emerald-700 dark:text-emerald-200/80">
          {hover === null ? `Up ${delta}% across ${range}` : `Point ${hover + 1}: ${points[hover]} units`}
        </p>
      </div>
      <Metric label="Conversion" value="4.8%" hint="Checkout start → paid" tone="text-cyan-700 dark:text-cyan-300" />
      <Metric label="Active seats" value="1,284" hint="Paid workspaces" tone="text-emerald-700 dark:text-emerald-300" />
      <Metric label="Retention" value="96.2%" hint="Logo retention, 90d" tone="text-indigo-700 dark:text-indigo-300" />
      <Metric label="Refunds" value="0.4%" hint="Lifetime deal window" tone="text-amber-700 dark:text-amber-300" />
    </div>
  );
}

function Metric({ label, value, hint, tone }: { label: string; value: string; hint: string; tone: string }) {
  return (
    <div className={`${CARD} p-4`}>
      <p className="text-[11px] uppercase tracking-[0.16em] text-zinc-500">{label}</p>
      <p className={`mt-2 font-mono text-xl font-semibold tabular-nums ${tone}`}>{value}</p>
      <p className="mt-1 text-xs text-zinc-500">{hint}</p>
    </div>
  );
}

function sparkPath(values: readonly number[], width: number, height: number) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  return values
    .map((value, index) => {
      const x = (index / (values.length - 1)) * width;
      const y = height - ((value - min) / (max - min || 1)) * (height - 12) - 6;
      return `${index === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");
}

export default KpiBento;
