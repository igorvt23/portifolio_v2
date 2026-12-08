"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Trash2, Zap } from "lucide-react";
import { Bolt } from "./bolt";
import { usePrefs } from "./providers";

type Spark = {
  id: number;
  x: number;
  y: number;
  size: number;
  rotate: number;
  tone: "blue" | "white" | "ink";
};

const MAX_BOLTS = 60;
const TONES: Spark["tone"][] = ["blue", "blue", "blue", "white", "ink"];

/** Zig-zag strike path from the top of the screen to (x, y). */
function strikePath(x: number, y: number) {
  const steps = 7;
  let d = `M ${x + (Math.random() - 0.5) * 160} -20`;
  for (let i = 1; i < steps; i++) {
    const py = (y / steps) * i;
    const px = x + (Math.random() - 0.5) * 90 * (1 - i / steps);
    d += ` L ${px} ${py}`;
  }
  return `${d} L ${x} ${y}`;
}

/** "Summon bolt": cartoon bolts strike a random spot; drag them around, double-click to remove. */
export function Storm() {
  const { t, unlock } = usePrefs();
  const [bolts, setBolts] = useState<Spark[]>([]);
  const [strikes, setStrikes] = useState<{ id: number; d: string }[]>([]);
  const [flash, setFlash] = useState(0);
  const [hint, setHint] = useState(false);
  const nextId = useRef(1);

  const summon = useCallback(() => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const size = 48 + Math.random() * 64;
    const x = 24 + Math.random() * (vw - size - 48);
    const y = 90 + Math.random() * (vh - size * 1.5 - 200);
    const id = nextId.current++;
    setStrikes((s) => [...s, { id, d: strikePath(x + size / 3, y + size / 2) }]);
    setTimeout(() => setStrikes((s) => s.filter((k) => k.id !== id)), 650);
    setFlash((f) => f + 1);
    setBolts((prev) => {
      const next = [...prev, { id, x, y, size, rotate: -25 + Math.random() * 50, tone: TONES[Math.floor(Math.random() * TONES.length)] }];
      if (next.length >= 20) unlock("storm");
      return next.slice(-MAX_BOLTS);
    });
    unlock("firstBolt");
    if (nextId.current === 2) setHint(true);
  }, [unlock]);

  useEffect(() => {
    if (!hint) return;
    const id = setTimeout(() => setHint(false), 4500);
    return () => clearTimeout(id);
  }, [hint]);

  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-[55]" aria-hidden>
        <svg className="absolute inset-0 h-full w-full">
          <AnimatePresence>
            {strikes.map((s) => (
              <motion.path
                key={s.id}
                d={s.d}
                fill="none"
                stroke="var(--brand-2)"
                strokeWidth="6"
                strokeLinejoin="round"
                strokeLinecap="round"
                style={{ filter: "drop-shadow(0 0 8px var(--brand-2))" }}
                initial={{ pathLength: 0, opacity: 1 }}
                animate={{ pathLength: 1, opacity: [1, 1, 0] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
              />
            ))}
          </AnimatePresence>
        </svg>

        <AnimatePresence>
          {bolts.map((b) => (
            <motion.div
              key={b.id}
              drag
              dragMomentum
              dragElastic={0.2}
              whileDrag={{ scale: 1.2, rotate: b.rotate + 15, zIndex: 10 }}
              whileHover={{ scale: 1.08 }}
              onDoubleClick={() => setBolts((prev) => prev.filter((k) => k.id !== b.id))}
              initial={{ scale: 0, opacity: 0, rotate: b.rotate - 40 }}
              animate={{ scale: 1, opacity: 1, rotate: b.rotate }}
              exit={{ scale: 0, opacity: 0, rotate: b.rotate + 90, transition: { duration: 0.25 } }}
              transition={{ type: "spring", stiffness: 500, damping: 14 }}
              className="pointer-events-auto absolute cursor-grab touch-none active:cursor-grabbing"
              style={{ left: b.x, top: b.y, width: b.size * 0.66, height: b.size }}
            >
              <Bolt tone={b.tone} className="h-full w-full drop-shadow-[0_0_14px_var(--glow)]" />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Flash of light on each strike */}
      <AnimatePresence>
        {flash > 0 && (
          <motion.div
            key={flash}
            className="zap-flash pointer-events-none fixed inset-0 z-[54] bg-[var(--brand-2)] mix-blend-screen"
            style={{ opacity: 0 }}
            aria-hidden
          />
        )}
      </AnimatePresence>

      <div className="fixed bottom-5 left-3 z-[58] flex items-end gap-2 sm:left-5">
        <div className="relative">
          <AnimatePresence>
            {hint && (
              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                className="toon absolute bottom-full left-0 mb-3 w-56 px-3 py-2 text-xs font-semibold"
              >
                {t.game.hint}
              </motion.p>
            )}
          </AnimatePresence>
          <motion.button
            type="button"
            onClick={summon}
            whileTap={{ scale: 0.92, rotate: -6 }}
            className="toon-btn h-12 bg-surface px-4 text-sm"
            aria-label={t.game.summon}
          >
            <Zap className="h-5 w-5 fill-[var(--brand)] text-[var(--brand)]" aria-hidden />
            <span className="hidden sm:inline">{t.game.summon}</span>
            {bolts.length > 0 && (
              <span className="rounded-full bg-brand px-1.5 text-xs text-brand-fg" aria-hidden>
                {bolts.length}
              </span>
            )}
          </motion.button>
        </div>

        <AnimatePresence>
          {bolts.length > 0 && (
            <motion.button
              type="button"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              onClick={() => setBolts([])}
              className="toon-btn h-12 w-12 bg-surface"
              aria-label={t.game.clear}
              title={t.game.clear}
            >
              <Trash2 className="h-4 w-4" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}

/** Unlocks "explorer" once every section has been on screen. */
export function SectionTracker() {
  const { unlock } = usePrefs();
  useEffect(() => {
    const ids = ["inicio", "ia", "manuais", "certificados", "sobre", "contato"];
    const seen = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) seen.add(e.target.id);
        if (ids.every((id) => seen.has(id))) {
          unlock("explorer");
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [unlock]);
  return null;
}
