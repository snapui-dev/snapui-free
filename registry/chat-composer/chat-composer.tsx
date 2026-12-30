"use client";

import { FormEvent, KeyboardEvent, useMemo, useState } from "react";
import { motion } from "motion/react";
import { ArrowUp, Paperclip, Sparkles } from "lucide-react";

const MODELS = [
  { id: "Snap-4", tone: "bg-zinc-900 text-white dark:bg-white dark:text-zinc-950" },
  { id: "Snap-4 Mini", tone: "bg-cyan-400/15 text-cyan-800 dark:text-cyan-100" },
  { id: "Reasoner", tone: "bg-amber-400/15 text-amber-800 dark:text-amber-100" },
] as const;

const COMMANDS = [
  { cmd: "/blocks", hint: "Insert a catalog block" },
  { cmd: "/install", hint: "Write the shadcn add command" },
  { cmd: "/review", hint: "Critique the current UI" },
];

type Message = { id: string; role: "user" | "assistant"; text: string; code?: boolean };

export function ChatComposer() {
  const [model, setModel] = useState<(typeof MODELS)[number]["id"]>("Snap-4");
  const [context, setContext] = useState(["blocks/agent-trace", "docs/registry"]);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    { id: "m0", role: "assistant", text: "Drop a prompt, or type / to open commands." },
    { id: "m1", role: "assistant", text: "npx shadcn@latest add https://snapui.dev/r/agent-trace.json", code: true },
  ]);
  const [streaming, setStreaming] = useState(false);

  const slashOpen = draft.startsWith("/");
  const filtered = useMemo(
    () => COMMANDS.filter((item) => item.cmd.startsWith(draft.split(" ")[0] ?? "/")),
    [draft],
  );

  async function send(text: string) {
    const value = text.trim();
    if (!value || streaming) return;
    setMessages((prev) => [...prev, { id: crypto.randomUUID(), role: "user", text: value }]);
    setDraft("");
    setStreaming(true);
    const reply = `Using ${model}. I can install that block, keep the live preview, and leave the source in the Code tab.`;
    const id = crypto.randomUUID();
    setMessages((prev) => [...prev, { id, role: "assistant", text: "" }]);
    for (let i = 1; i <= reply.length; i += 1) {
      await new Promise((resolve) => setTimeout(resolve, 12));
      setMessages((prev) => prev.map((message) => (message.id === id ? { ...message, text: reply.slice(0, i) } : message)));
    }
    setStreaming(false);
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    void send(draft);
  }

  function onKey(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void send(draft);
    }
  }

  return (
    <div className="flex w-full max-w-xl flex-col overflow-hidden rounded-[20px] border border-black/10 bg-white shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] dark:border-white/[0.08] dark:bg-[#09090B] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
      <div className="flex flex-wrap items-center gap-2 border-b border-zinc-200/80 px-3 py-2.5 dark:border-white/10">
        <span className="mr-1 hidden font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400 sm:inline">Model</span>
        {MODELS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setModel(item.id)}
            className={`rounded-full px-2.5 py-1 text-xs font-medium transition ${
              model === item.id ? item.tone : "text-zinc-500 hover:bg-zinc-100 dark:hover:bg-white/5"
            }`}
          >
            {item.id}
          </button>
        ))}
        <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-emerald-400/15 px-2 py-0.5 font-mono text-[10px] text-emerald-700 dark:text-emerald-300">
          <span className={`h-1.5 w-1.5 rounded-full bg-emerald-400 ${streaming ? "animate-pulse" : ""}`} />
          {streaming ? "streaming" : "ready"}
        </span>
      </div>
      <div className="flex min-h-48 flex-col gap-2 overflow-y-auto px-4 py-3">
        {messages.map((message) => (
          <motion.div
            key={message.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className={`max-w-[90%] rounded-2xl px-3 py-2 text-sm leading-6 ${
              message.role === "user"
                ? "ml-auto bg-zinc-900 text-white dark:bg-white dark:text-zinc-950"
                : message.code
                  ? "border border-black/10 bg-zinc-950 font-mono text-[12px] text-cyan-100 dark:border-white/[0.08] dark:bg-[#101014]"
                  : "bg-zinc-100 text-zinc-800 dark:bg-white/5 dark:text-zinc-200"
            }`}
          >
            {message.code ? (
              <span>
                <span className="text-fuchsia-300">npx</span>{" "}
                <span className="text-amber-200">shadcn@latest</span>{" "}
                <span className="text-emerald-300">add</span>{" "}
                <span className="text-cyan-200">https://snapui.dev/r/agent-trace.json</span>
              </span>
            ) : (
              message.text
            )}
            {streaming && message.role === "assistant" && message.text.length === 0 ? "…" : null}
          </motion.div>
        ))}
      </div>
      <div className="flex flex-wrap gap-1.5 px-3 pb-2">
        {context.map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => setContext((prev) => prev.filter((item) => item !== chip))}
            className="rounded-full border border-black/10 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-600 dark:border-white/[0.08] dark:bg-[#16161B] dark:text-zinc-300"
          >
            {chip} ×
          </button>
        ))}
      </div>
      <form onSubmit={onSubmit} className="relative border-t border-zinc-200/80 p-3 dark:border-white/10">
        {slashOpen ? (
          <div className="absolute bottom-[calc(100%-4px)] left-3 right-3 overflow-hidden rounded-xl border border-black/10 bg-white shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] dark:border-white/[0.08] dark:bg-[#16161B] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
            {filtered.map((item) => (
              <button
                key={item.cmd}
                type="button"
                onClick={() => setDraft(`${item.cmd} `)}
                className="flex w-full items-center justify-between px-3 py-2 text-left text-sm hover:bg-indigo-400/10"
              >
                <span className="font-mono text-xs text-cyan-700 dark:text-cyan-200">{item.cmd}</span>
                <span className="text-xs text-zinc-500">{item.hint}</span>
              </button>
            ))}
          </div>
        ) : null}
        <textarea
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={onKey}
          rows={2}
          placeholder="Ask SnapUI, or type /"
          className="w-full resize-none bg-transparent text-sm outline-none placeholder:text-zinc-400"
        />
        <div className="mt-2 flex items-center justify-between">
          <button type="button" className="rounded-full p-1.5 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/5" aria-label="Attach">
            <Paperclip className="h-4 w-4" />
          </button>
          <motion.button
            type="submit"
            whileTap={{ scale: 0.96 }}
            disabled={streaming}
            className="inline-flex items-center gap-1 rounded-full bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white disabled:opacity-50 dark:bg-white dark:text-zinc-950"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Send
            <ArrowUp className="h-3.5 w-3.5" />
          </motion.button>
        </div>
      </form>
    </div>
  );
}

export default ChatComposer;
