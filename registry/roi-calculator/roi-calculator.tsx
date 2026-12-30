"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";

const CURRENCIES = {
  USD: { symbol: "$", rate: 1 },
  EUR: { symbol: "€", rate: 0.92 },
  GBP: { symbol: "£", rate: 0.78 },
} as const;

type Currency = keyof typeof CURRENCIES;

export function RoiCalculator() {
  const [seats, setSeats] = useState(8);
  const [annual, setAnnual] = useState(true);
  const [currency, setCurrency] = useState<Currency>("USD");
  const [hours, setHours] = useState(6);

  const math = useMemo(() => {
    const seatPrice = annual ? 16 : 20;
    const spend = seats * seatPrice * (annual ? 12 : 1);
    const savedHours = seats * hours * (annual ? 12 : 1);
    const savedValue = savedHours * 85;
    const { symbol, rate } = CURRENCIES[currency];
    const format = (value: number) => `${symbol}${Math.round(value * rate).toLocaleString()}`;
    return {
      spend: format(spend),
      saved: format(savedValue),
      roi: Math.max(0, Math.round(((savedValue - spend) / spend) * 100)),
      perSeat: format(seatPrice),
      period: "/seat/mo",
    };
  }, [annual, currency, hours, seats]);

  return (
    <div className="w-full max-w-xl rounded-[20px] border border-black/10 bg-white p-5 text-zinc-900 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] dark:border-white/[0.08] dark:bg-[#09090B] dark:text-zinc-100 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-300">Pricing math</p>
          <h3 className="mt-1 text-lg font-semibold tracking-tight">Seat ROI calculator</h3>
        </div>
        <div className="flex rounded-full border border-emerald-400/20 p-0.5">
          {(["USD", "EUR", "GBP"] as Currency[]).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCurrency(item)}
              className={`rounded-full px-2 py-1 text-xs font-medium ${currency === item ? "bg-emerald-400 text-emerald-950" : "text-zinc-500"}`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="flex items-center justify-between text-xs text-zinc-500">
            Seats <span className="font-mono tabular-nums text-emerald-700 dark:text-emerald-200">{seats}</span>
          </span>
          <input
            type="range"
            min={1}
            max={40}
            value={seats}
            onChange={(event) => setSeats(Number(event.target.value))}
            className="mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-zinc-200 accent-emerald-500 dark:bg-white/15 [&::-moz-range-thumb]:h-3.5 [&::-moz-range-thumb]:w-3.5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-emerald-500 [&::-webkit-slider-thumb]:h-3.5 [&::-webkit-slider-thumb]:w-3.5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-emerald-500"
          />
        </label>
        <label className="block">
          <span className="flex items-center justify-between text-xs text-zinc-500">
            Hours saved / seat / mo <span className="font-mono tabular-nums text-cyan-700 dark:text-cyan-200">{hours}</span>
          </span>
          <input
            type="range"
            min={1}
            max={20}
            value={hours}
            onChange={(event) => setHours(Number(event.target.value))}
            className="mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-zinc-200 accent-cyan-500 dark:bg-white/15 [&::-moz-range-thumb]:h-3.5 [&::-moz-range-thumb]:w-3.5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-cyan-500 [&::-webkit-slider-thumb]:h-3.5 [&::-webkit-slider-thumb]:w-3.5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-cyan-500"
          />
        </label>
      </div>

      <div className="mt-4 flex items-center justify-between rounded-xl border border-emerald-400/20 px-3 py-2">
        <span className="text-sm">Annual billing · 20% off</span>
        <button
          type="button"
          role="switch"
          aria-checked={annual}
          onClick={() => setAnnual((value) => !value)}
          className={`relative h-6 w-10 rounded-full transition ${annual ? "bg-emerald-400" : "bg-zinc-300 dark:bg-zinc-700"}`}
        >
          <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition ${annual ? "left-4" : "left-0.5"}`} />
        </button>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2">
        <Stat label="Plan" value={`${math.perSeat}${math.period}`} />
        <Stat label="Spend" value={math.spend} />
        <Stat label="Value saved" value={math.saved} />
      </div>
      <motion.p layout className="mt-4 text-sm text-zinc-500">
        Estimated ROI <span className="font-semibold text-emerald-600 dark:text-emerald-300">{math.roi}%</span> at {seats} seats.
      </motion.p>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-emerald-400/10 px-3 py-2">
      <p className="text-[11px] text-zinc-500">{label}</p>
      <p className="mt-1 font-mono text-sm font-medium tabular-nums text-emerald-800 dark:text-emerald-100">{value}</p>
    </div>
  );
}

export default RoiCalculator;
