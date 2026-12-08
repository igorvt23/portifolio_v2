"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useAnimationControls } from "motion/react";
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
const CHARGE_PER_BOLT = 10;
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

export function Storm() {
  const { t, unlock } = usePrefs();
  const [bolts, setBolts] = useState<Spark[]>([]);
  const [strikes, setStrikes] = useState<{ id: number; d: string }[]>([]);
  const [flash, setFlash] = useState(0);
  const [charge, setCharge] = useState(0);
  const [overload, setOverload] = useState(false);
  const [hint, setHint] = useState(false);
  const [hot, setHot] = useState(false);
  const batteryRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);
  const shake = useAnimationControls();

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
    setHint(true);
  }, [unlock]);

  useEffect(() => {
    if (!hint) return;
    const id = setTimeout(() => setHint(false), 5000);
    return () => clearTimeout(id);
  }, [hint]);

  const overBattery = (px: number, py: number) => {
    const r = batteryRef.current?.getBoundingClientRect();
    if (!r) return false;
    const pad = 24;
    return px > r.left - pad && px < r.right + pad && py > r.top - pad && py < r.bottom + pad;
  };

  const absorb = (id: number) => {
    setBolts((prev) => prev.filter((b) => b.id !== id));
    setCharge((c) => {
      const next = Math.min(100, c + CHARGE_PER_BOLT);
      if (next >= 100 && c < 100) {
        setOverload(true);
        unlock("charged");
        shake.start({ x: [0, -10, 10, -8, 8, -4, 4, 0], transition: { duration: 0.6 } });
        setTimeout(() => {
          setOverload(false);
          setCharge(0);
        }, 2200);
      }
      return next;
    });
  };

  return (
    <>
      {/* Bolts live in a fixed layer above the page */}
      <motion.div animate={shake} className="pointer-events-none fixed inset-0 z-[55]" aria-hidden>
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
              onDrag={(_, info) => setHot(overBattery(info.point.x - window.scrollX, info.point.y - window.scrollY))}
              onDragEnd={(_, info) => {
                setHot(false);
                if (overBattery(info.point.x - window.scrollX, info.point.y - window.scrollY)) absorb(b.id);
              }}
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
      </motion.div>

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
      <AnimatePresence>
        {overload && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pointer-events-none fixed inset-0 z-[65] grid place-items-center bg-[var(--brand)]/80 backdrop-blur-sm"
            aria-live="assertive"
          >
            <motion.p
              initial={{ scale: 0.3, rotate: -12 }}
              animate={{ scale: [0.3, 1.25, 1], rotate: [-12, 6, -4] }}
              className="font-display text-[clamp(3rem,12vw,9rem)] font-black italic text-white [text-shadow:6px_6px_0_#05070b] [-webkit-text-stroke:3px_#05070b]"
            >
              {t.game.overload}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Control dock */}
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

        <AnimatePresence>
          {(bolts.length > 0 || charge > 0) && (
            <motion.div
              ref={batteryRef}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: hot ? 1.15 : 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              className="flex h-12 items-center gap-1"
              role="meter"
              aria-label={t.game.battery}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={charge}
            >
              <div className={`relative h-12 w-24 overflow-hidden rounded-xl border-2 border-line bg-surface shadow-[3px_3px_0_0_var(--shadow)] ${hot ? "ring-4 ring-[var(--brand-2)]" : ""}`}>
                <motion.div
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-[var(--brand)] to-[var(--brand-2)]"
                  animate={{ width: `${charge}%` }}
                  transition={{ type: "spring", stiffness: 200, damping: 20 }}
                />
                <span className="relative flex h-full items-center justify-center gap-1 text-xs font-black">
                  <Zap className="h-3.5 w-3.5" aria-hidden />
                  {charge}%
                </span>
              </div>
              <span className="h-5 w-1.5 rounded-r-md border-2 border-l-0 border-line bg-surface" />
            </motion.div>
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
