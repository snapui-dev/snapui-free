"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Command, CornerDownLeft } from "lucide-react";

type Action = { id: string; label: string; hint: string; children?: Action[] };

const ACTIONS: Action[] = [
  { id: "blocks", label: "Open blocks", hint: "Catalog", children: [
    { id: "agent-trace", label: "Agent Reasoning Trace", hint: "Free" },
    { id: "command-palette", label: "Command Palette", hint: "Free" },
    { id: "usage-meter", label: "Usage Meter", hint: "Pro" },
  ] },
  { id: "install", label: "Copy install command", hint: "CLI" },
  { id: "theme", label: "Toggle preview theme", hint: "View" },
  { id: "docs", label: "Open llms.txt", hint: "Agents" },
  { id: "license", label: "Verify license key", hint: "Account" },
];

export function CommandPalette() {
  const [open, setOpen] = useState(true);
  const [query, setQuery] = useState("");
  const [stack, setStack] = useState<Action[]>([]);
  const [active, setActive] = useState(0);
  const [last, setLast] = useState("Press ⌘K or Ctrl+K");
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [embedded, setEmbedded] = useState(true);

  useLayoutEffect(() => {
    setEmbedded(Boolean(rootRef.current?.closest("[data-snapui-preview]")));
  }, []);

  const items = stack.at(-1)?.children ?? ACTIONS;
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) => `${item.label} ${item.hint}`.toLowerCase().includes(q) || fuzzy(item.label, q));
  }, [items, query]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (rootRef.current?.closest("[data-snapui-preview]")) return;
      if (document.querySelector("[data-site-command]")) return;
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      }
      if (!open) return;
      if (event.key === "Escape") {
        if (stack.length) setStack((prev) => prev.slice(0, -1));
        else setOpen(false);
      }
      if (event.key === "ArrowDown") {
        event.preventDefault();
        setActive((value) => Math.min(filtered.length - 1, value + 1));
      }
      if (event.key === "ArrowUp") {
        event.preventDefault();
        setActive((value) => Math.max(0, value - 1));
      }
      if (event.key === "Enter" && filtered[active]) choose(filtered[active]);
      if (event.key === "Backspace" && query === "" && stack.length) setStack((prev) => prev.slice(0, -1));
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, filtered, open, query, stack.length]);

  function choose(action: Action) {
    if (action.children) {
      setStack((prev) => [...prev, action]);
      setQuery("");
      setActive(0);
      return;
    }
    setLast(action.label);
    setOpen(false);
    setQuery("");
    setStack([]);
  }

  return (
    <div ref={rootRef} className="relative flex min-h-80 w-full max-w-xl items-start justify-center overflow-hidden rounded-[20px] border border-black/10 bg-zinc-50 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] dark:border-white/[0.08] dark:bg-[#09090B] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3 py-2 text-sm dark:border-white/[0.08] dark:bg-[#16161B]"
      >
        <Command className="h-4 w-4 text-amber-500" />
        Open palette
        <Keycap>⌘K</Keycap>
      </button>
      <p className="absolute bottom-4 left-4 text-xs text-zinc-500">Last action: {last}</p>
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            className="absolute inset-x-4 top-16 overflow-hidden rounded-2xl border border-black/10 bg-white shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] dark:border-white/[0.08] dark:bg-[#16161B] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
          >
            <input
              autoFocus={!embedded}
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setActive(0);
              }}
              placeholder={stack.length ? `Search in ${stack.at(-1)?.label}` : "Search actions"}
              className="w-full border-b border-amber-400/20 bg-transparent px-4 py-3 text-sm outline-none"
            />
            <ul className="max-h-56 overflow-y-auto py-1">
              {filtered.map((item, index) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(index)}
                    onClick={() => choose(item)}
                    className={`flex w-full items-center justify-between px-4 py-2 text-left text-sm ${
                      index === active ? "bg-zinc-100 text-zinc-950 dark:bg-white/[0.06] dark:text-zinc-50" : ""
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="flex items-center gap-2 text-xs text-zinc-500">
                      {item.hint}
                      {index === active ? <Keycap><CornerDownLeft className="h-3 w-3" /></Keycap> : null}
                    </span>
                  </button>
                </li>
              ))}
              {filtered.length === 0 ? <li className="px-4 py-6 text-center text-sm text-zinc-500">No matches</li> : null}
            </ul>
            <div className="flex items-center gap-2 border-t border-amber-400/15 px-4 py-2 text-[11px] text-zinc-500">
              <Keycap>↑</Keycap>
              <Keycap>↓</Keycap>
              <span>move</span>
              <Keycap>↵</Keycap>
              <span>select</span>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function Keycap({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex min-w-5 items-center justify-center rounded-md border border-amber-400/30 bg-amber-50 px-1.5 py-0.5 font-mono text-[10px] text-amber-800 shadow-[inset_0_-1px_0_rgba(0,0,0,0.08)] dark:bg-amber-400/10 dark:text-amber-100">
      {children}
    </span>
  );
}

function fuzzy(label: string, query: string) {
  let i = 0;
  const hay = label.toLowerCase();
  for (const char of hay) {
    if (char === query[i]) i += 1;
    if (i === query.length) return true;
  }
  return false;
}

export default CommandPalette;
