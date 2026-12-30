"use client";

import { useId, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const WORDS = ["Install", "Preview", "Tune", "Ship"];

function MorphWord({ value }: { value: string }) {
  const uid = useId();
  const letters = useMemo(() => {
    const seen: Record<string, number> = {};
    return value.split("").map((char) => {
      const key = char.toLowerCase();
      seen[key] = (seen[key] ?? 0) + 1;
      return { id: `${uid}-${key}-${seen[key]}`, label: char === " " ? "\u00A0" : char };
    });
  }, [uid, value]);

  return (
    <span className="inline-flex" aria-label={value}>
      <AnimatePresence mode="popLayout" initial={false}>
        {letters.map((letter) => (
          <motion.span
            key={letter.id}
            layout
            initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
            className="inline-block"
            aria-hidden
          >
            {letter.label}
          </motion.span>
        ))}
      </AnimatePresence>
    </span>
  );
}

export function TextMorph() {
  const [index, setIndex] = useState(0);
  const word = WORDS[index];

  return (
    <div className="grid min-h-[320px] w-full max-w-2xl place-items-center rounded-[28px] border border-zinc-200 bg-white p-8 text-zinc-900 dark:border-white/10 dark:bg-[#0b0d12] dark:text-zinc-100">
      <div className="text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">Text morph</p>
        <h2 className="mt-5 min-h-[64px] text-5xl font-semibold tracking-[-0.05em] sm:text-6xl">
          <MorphWord value={word} />
        </h2>
        <p className="mt-3 text-sm text-zinc-500">Shared letters stay put. New letters fade into the word.</p>
        <div className="mt-6 flex justify-center gap-2">
          {WORDS.map((item, itemIndex) => (
            <button
              key={item}
              type="button"
              onClick={() => setIndex(itemIndex)}
              className={`rounded-full px-3 py-1.5 text-xs ${index === itemIndex ? "bg-zinc-900 text-white dark:bg-white dark:text-[#1a0b08]" : "border border-zinc-200 dark:border-white/10"}`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TextMorph;
