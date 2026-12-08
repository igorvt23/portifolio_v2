"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUp, X } from "lucide-react";
import { Bolt } from "./bolt";
import { usePrefs } from "./providers";
import { profile } from "@/data/profile";

type Msg = { role: "user" | "assistant"; content: string; cta?: "instagram"; pending?: boolean };

const IG = "[[INSTAGRAM]]";
const ERR = "[[ERROR]]";
const MAX = 500;

export function ChatWidget() {
  const { t, chatOpen, setChatOpen, unlock } = usePrefs();
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs]);

  useEffect(() => {
    if (!chatOpen) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setChatOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [chatOpen, setChatOpen]);

  const patchLast = (fn: (m: Msg) => Msg) => setMsgs((prev) => [...prev.slice(0, -1), fn(prev[prev.length - 1])]);

  async function send(text: string) {
    const q = text.trim().slice(0, MAX);
    if (!q || busy) return;
    unlock("chatter");
    setInput("");
    setBusy(true);
    const history = [...msgs.filter((m) => !m.pending), { role: "user" as const, content: q }];
    setMsgs([...history, { role: "assistant", content: "", pending: true }]);

    // Only the last turns go to the server (it rejects longer histories).
    const payload = history.slice(-11).map(({ role, content }) => ({ role, content }));
    while (payload.length && payload[0].role !== "user") payload.shift();

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: payload }),
      });
      if (!res.ok || !res.body) {
        const content = res.status === 429 ? t.chat.limit : t.chat.error;
        patchLast(() => ({ role: "assistant", content, cta: res.status === 429 ? undefined : "instagram" }));
        return;
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let acc = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        const visible = acc.replace(IG, "").replace(ERR, "");
        patchLast((m) => ({ ...m, content: visible, pending: !visible }));
      }
      if (acc.includes(ERR) && !acc.replace(ERR, "").trim()) {
        patchLast(() => ({ role: "assistant", content: t.chat.error, cta: "instagram" }));
      } else if (acc.includes(IG) || acc.includes(ERR)) {
        const clean = acc.replace(IG, "").replace(ERR, "").trim();
        patchLast(() => ({ role: "assistant", content: clean || t.chat.unknown, cta: "instagram" }));
      } else {
        patchLast((m) => ({ ...m, content: acc.trim(), pending: false }));
      }
    } catch {
      patchLast(() => ({ role: "assistant", content: t.chat.error, cta: "instagram" }));
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <motion.button
        type="button"
        onClick={() => setChatOpen(!chatOpen)}
        aria-label={t.chat.open}
        aria-expanded={chatOpen}
        whileHover={{ scale: 1.06, rotate: -4 }}
        whileTap={{ scale: 0.94 }}
        className="fixed bottom-5 right-5 z-[60] grid h-16 w-16 place-items-center rounded-full border-2 border-line bg-brand shadow-[4px_4px_0_0_var(--shadow)]"
      >
        <AnimatePresence mode="wait" initial={false}>
          {chatOpen ? (
            <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <X className="h-7 w-7 text-brand-fg" />
            </motion.span>
          ) : (
            <motion.span key="b" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="relative">
              <Bolt tone="white" className="h-10 w-7" />
              <span className="absolute -right-3 -top-2 rounded-full border-2 border-line bg-surface px-1 text-[9px] font-black text-fg">AI</span>
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      <AnimatePresence>
        {chatOpen && (
          <motion.div
            role="dialog"
            aria-label={t.chat.title}
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="toon fixed bottom-24 right-3 z-[60] flex h-[min(36rem,calc(100dvh-8rem))] w-[min(24rem,calc(100vw-1.5rem))] origin-bottom-right flex-col overflow-hidden sm:right-5"
          >
            <div className="flex items-center gap-3 border-b-2 border-line bg-brand px-4 py-3 text-brand-fg">
              <span className="grid h-10 w-10 place-items-center rounded-full border-2 border-[#05070b] bg-white">
                <Bolt className="h-7 w-5" />
              </span>
              <div className="flex-1">
                <p className="font-display font-extrabold leading-tight">{t.chat.title}</p>
                <p className="text-xs opacity-85">{t.chat.subtitle}</p>
              </div>
              <button type="button" onClick={() => setChatOpen(false)} aria-label={t.a11y.close} className="rounded-full p-1 hover:bg-black/10">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div ref={listRef} className="halftone flex-1 space-y-3 overflow-y-auto p-4" aria-live="polite">
              <Bubble role="assistant">{t.chat.greeting}</Bubble>
              {msgs.map((m, i) => (
                <Bubble key={i} role={m.role}>
                  {m.pending ? (
                    <span className="inline-flex items-center gap-2 text-muted">
                      <Bolt className="flicker h-4 w-3" /> {t.chat.thinking}
                    </span>
                  ) : (
                    m.content
                  )}
                  {m.cta === "instagram" && (
                    <>
                      <br />
                      <a
                        href={profile.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="toon-btn mt-2 bg-brand px-3 py-1.5 text-xs text-brand-fg"
                      >
                        Instagram · {profile.instagramHandle}
                      </a>
                    </>
                  )}
                </Bubble>
              ))}
              {msgs.length === 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {t.chat.suggestions.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => send(s)}
                      className="rounded-full border-2 border-line bg-surface px-3 py-1.5 text-left text-xs font-semibold transition-colors hover:bg-brand hover:text-brand-fg"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="border-t-2 border-line bg-surface p-3"
            >
              <div className="flex items-end gap-2 rounded-2xl border-2 border-line bg-surface-2 p-1.5 focus-within:border-brand">
                <label htmlFor="chat-input" className="sr-only">
                  {t.chat.placeholder}
                </label>
                <textarea
                  id="chat-input"
                  ref={inputRef}
                  rows={1}
                  value={input}
                  maxLength={MAX}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      send(input);
                    }
                  }}
                  placeholder={t.chat.placeholder}
                  className="max-h-28 flex-1 resize-none bg-transparent px-2 py-2 text-sm outline-none placeholder:text-muted"
                />
                <button
                  type="submit"
                  disabled={busy || !input.trim()}
                  aria-label={t.chat.send}
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border-2 border-line bg-brand text-brand-fg transition-opacity disabled:opacity-40"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-2 text-center text-[10px] text-muted">{t.chat.disclaimer}</p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Bubble({ role, children }: { role: "user" | "assistant"; children: React.ReactNode }) {
  const me = role === "user";
  return (
    <motion.div
      initial={{ opacity: 0, y: 8, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      className={`flex ${me ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`max-w-[85%] whitespace-pre-wrap rounded-2xl border-2 border-line px-3.5 py-2.5 text-sm leading-relaxed ${
          me ? "rounded-br-md bg-brand text-brand-fg" : "rounded-bl-md bg-surface"
        }`}
      >
        {children}
      </div>
    </motion.div>
  );
}
