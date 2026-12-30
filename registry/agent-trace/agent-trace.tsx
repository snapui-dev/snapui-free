"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check, ChevronRight, CircleDot, LoaderCircle, Wrench } from "lucide-react";

type StepStatus = "queued" | "running" | "done";

type TraceStep = {
  id: string;
  kind: "reason" | "tool" | "result";
  title: string;
  detail: string;
  tool?: string;
};

const SCRIPT: TraceStep[] = [
  {
    id: "1",
    kind: "reason",
    title: "Parse the request",
    detail: "The user wants a pricing table that supports annual billing and seat math.",
  },
  {
    id: "2",
    kind: "tool",
    title: "Search catalog",
    detail: "Matched roi-calculator and feature-matrix. Prefer the calculator for live totals.",
    tool: "registry.search",
  },
  {
    id: "3",
    kind: "tool",
    title: "Read block source",
    detail: "Loaded roi-calculator.tsx — 148 lines, dependencies: motion, lucide-react.",
    tool: "fs.read",
  },
  {
    id: "4",
    kind: "reason",
    title: "Plan the install",
    detail: "Add the free block, keep currency toggle, and wire the annual discount to 20%.",
  },
  {
    id: "5",
    kind: "result",
    title: "Ready to paste",
    detail: "npx shadcn@latest add https://snapui.dev/r/roi-calculator.json — preview is interactive on the block page.",
  },
];

export function AgentTrace() {
  const [cursor, setCursor] = useState(0);
  const [open, setOpen] = useState<string | null>("1");
  const [running, setRunning] = useState(true);

  useEffect(() => {
    if (!running || cursor >= SCRIPT.length) return;
    const timer = window.setTimeout(() => {
      setCursor((value) => {
        const next = value + 1;
        if (next >= SCRIPT.length) setRunning(false);
        return next;
      });
    }, 900);
    return () => window.clearTimeout(timer);
  }, [cursor, running]);

  const steps = useMemo(
    () =>
      SCRIPT.map((step, index) => {
        const status: StepStatus = index < cursor ? "done" : index === cursor && running ? "running" : "queued";
        return { ...step, status };
      }),
    [cursor, running],
  );

  function replay() {
    setCursor(0);
    setRunning(true);
    setOpen("1");
  }

  const doneCount = steps.filter((step) => step.status === "done").length;

  return (
    <div className="w-full max-w-xl overflow-hidden rounded-[20px] border border-black/10 bg-white text-zinc-900 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] dark:border-white/[0.08] dark:bg-[#09090B] dark:text-zinc-100 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
      <div className="flex items-center justify-between border-b border-black/10 px-4 py-3 dark:border-white/[0.08]">
        <div>
          <div className="flex items-center gap-2">
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-cyan-700 dark:text-cyan-300">Agent run</p>
            <span className={`inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 font-mono text-[10px] ${running ? "bg-emerald-400/15 text-emerald-700 dark:text-emerald-300" : "bg-cyan-400/10 text-cyan-700 dark:text-cyan-200"}`}>
              <span className={`h-1.5 w-1.5 rounded-full ${running ? "animate-pulse bg-emerald-400" : "bg-cyan-400"}`} />
              {running ? "live" : "complete"}
            </span>
          </div>
          <h3 className="mt-0.5 text-sm font-semibold tracking-tight">Install a pricing block</h3>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] tabular-nums text-zinc-500">{doneCount}/{SCRIPT.length}</span>
          <button
            type="button"
            onClick={replay}
            className="rounded-full border border-cyan-400/30 px-2.5 py-1 text-xs font-medium text-cyan-800 hover:bg-cyan-400/10 dark:text-cyan-100"
          >
            Replay
          </button>
        </div>
      </div>
      <div className="h-1 bg-zinc-100 dark:bg-white/5">
        <motion.div
          className="h-full bg-cyan-400"
          animate={{ width: `${(doneCount / SCRIPT.length) * 100}%` }}
          transition={{ type: "spring", stiffness: 180, damping: 24 }}
        />
      </div>
      <ol className="divide-y divide-zinc-100 dark:divide-white/5">
        {steps.map((step) => (
          <li key={step.id}>
            <button
              type="button"
              onClick={() => setOpen((value) => (value === step.id ? null : step.id))}
              className="flex w-full items-start gap-3 px-4 py-3 text-left hover:bg-cyan-400/[0.04] dark:hover:bg-white/[0.03]"
            >
              <StatusIcon status={step.status} kind={step.kind} />
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2">
                  <span className="text-sm font-medium">{step.title}</span>
                  {step.tool ? (
                    <span className="rounded-md border border-amber-400/30 bg-amber-400/10 px-1.5 py-0.5 font-mono text-[10px] text-amber-700 dark:text-amber-200">
                      {step.tool}
                    </span>
                  ) : null}
                </span>
                <AnimatePresence initial={false}>
                  {open === step.id ? (
                    <motion.span
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ type: "spring", stiffness: 320, damping: 32 }}
                      className="mt-1 block overflow-hidden text-xs leading-5 text-zinc-500"
                    >
                      {step.detail}
                    </motion.span>
                  ) : null}
                </AnimatePresence>
              </span>
              <ChevronRight
                className={`mt-0.5 h-4 w-4 text-zinc-400 transition ${open === step.id ? "rotate-90" : ""}`}
              />
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

function StatusIcon({ status, kind }: { status: StepStatus; kind: TraceStep["kind"] }) {
  if (status === "running") return <LoaderCircle className="mt-0.5 h-4 w-4 animate-spin text-cyan-400" />;
  if (status === "done" && kind === "tool") return <Wrench className="mt-0.5 h-4 w-4 text-amber-400" />;
  if (status === "done" && kind === "result") return <Check className="mt-0.5 h-4 w-4 text-emerald-400" />;
  if (status === "done") return <Check className="mt-0.5 h-4 w-4 text-cyan-400" />;
  return <CircleDot className="mt-0.5 h-4 w-4 text-zinc-300 dark:text-zinc-700" />;
}

export default AgentTrace;
