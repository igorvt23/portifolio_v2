"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Lock } from "lucide-react";
import { Bolt } from "./bolt";
import { ACHIEVEMENTS, usePrefs } from "./providers";

export function AchievementsPanel({ onClose }: { onClose: () => void }) {
  const { t, unlocked } = usePrefs();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.parentElement?.contains(e.target as Node)) onClose();
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const pct = Math.round((unlocked.length / ACHIEVEMENTS.length) * 100);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: -6, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -6, scale: 0.97 }}
      className="toon absolute right-0 top-12 w-[min(20rem,calc(100vw-1.5rem))] p-4"
      role="dialog"
      aria-label={t.game.achievements}
    >
      <div className="mb-3 flex items-center justify-between">
        <p className="font-display text-lg font-extrabold">{t.game.achievements}</p>
        <span className="text-sm font-bold text-muted">
          {unlocked.length}/{ACHIEVEMENTS.length}
        </span>
      </div>
      <div className="mb-4 h-3 overflow-hidden rounded-full border-2 border-line bg-surface-2">
        <motion.div className="h-full bg-brand" initial={{ width: 0 }} animate={{ width: `${pct}%` }} />
      </div>
      <ul className="grid gap-2">
        {ACHIEVEMENTS.map((id) => {
          const done = unlocked.includes(id);
          const [name, desc] = t.game.list[id];
          return (
            <li key={id} className={`flex items-center gap-3 rounded-xl p-2 ${done ? "bg-surface-2" : "opacity-55"}`}>
              <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg border-2 border-line ${done ? "bg-brand" : "bg-surface"}`}>
                {done ? <Bolt tone="white" className="h-6 w-4" /> : <Lock className="h-4 w-4" aria-hidden />}
              </span>
              <span>
                <span className="block text-sm font-bold">{name}</span>
                <span className="block text-xs text-muted">{desc}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </motion.div>
  );
}

export function AchievementToast() {
  const { t, toast } = usePrefs();
  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 top-20 z-[70] flex justify-center px-4">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast}
            initial={{ y: -40, opacity: 0, scale: 0.8, rotate: -3 }}
            animate={{ y: 0, opacity: 1, scale: 1, rotate: 0 }}
            exit={{ y: -30, opacity: 0, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 420, damping: 22 }}
            className="toon flex items-center gap-3 px-4 py-3"
          >
            <span className="grid h-10 w-10 place-items-center rounded-xl border-2 border-line bg-brand">
              <Bolt tone="white" className="h-7 w-5" />
            </span>
            <span>
              <span className="block text-[11px] font-extrabold uppercase tracking-widest text-brand">{t.game.unlocked}</span>
              <span className="block font-display font-extrabold">{t.game.list[toast][0]}</span>
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
