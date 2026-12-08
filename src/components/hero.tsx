"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowDown, MessageCircle } from "lucide-react";
import { Bolt } from "./bolt";
import { usePrefs } from "./providers";
import { profile } from "@/data/profile";
import { allProjects } from "@/data/projects";
import { certificates, totalHours } from "@/data/certificates";

const ORBIT = [
  { className: "-left-6 top-6 h-16 w-11", r: "-18deg", delay: 0 },
  { className: "-right-5 top-1/3 h-12 w-8", r: "16deg", delay: 0.8 },
  { className: "left-4 -bottom-6 h-14 w-10", r: "8deg", delay: 1.6 },
];

export function Hero() {
  const { t, setChatOpen } = usePrefs();
  const stats = [
    { n: allProjects.length, label: t.hero.stats.projects },
    { n: totalHours.toLocaleString(), label: t.hero.stats.hours },
    { n: certificates.length, label: t.hero.stats.certs },
  ];

  return (
    <section id="inicio" className="relative isolate overflow-hidden px-4 pb-20 pt-32 sm:px-6 sm:pt-40">
      <div className="halftone absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <div className="absolute -top-40 left-1/2 -z-10 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-[var(--glow)] blur-[120px]" />
      <StrikeLines />

      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border-2 border-line bg-surface px-3 py-1 text-xs font-bold"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-2 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand" />
            </span>
            {t.hero.available}
          </motion.span>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="mt-6 font-display text-xl font-bold text-muted"
          >
            {t.hero.hello}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 }}
            className="font-display text-[clamp(2.75rem,8vw,5.5rem)] font-extrabold leading-[0.95] tracking-tight"
          >
            Igor Viana
            <br />
            <span className="electric-text">Tomaz</span>
            <Bolt className="ml-2 inline-block h-[0.8em] w-[0.55em] -rotate-6 align-baseline flicker" />
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-5 font-mono text-sm font-semibold uppercase tracking-[0.2em] text-brand"
          >
            {"// "}
            {t.hero.role}
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.26 }}
            className="mt-4 max-w-xl text-lg leading-relaxed text-muted"
          >
            {t.hero.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.34 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <a href="#ia" className="toon-btn bg-brand px-6 py-3 text-brand-fg">
              {t.hero.ctaProjects}
              <ArrowDown className="h-4 w-4" aria-hidden />
            </a>
            <button type="button" onClick={() => setChatOpen(true)} className="toon-btn bg-surface px-6 py-3">
              <MessageCircle className="h-4 w-4" aria-hidden />
              {t.hero.ctaChat}
            </button>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
            className="mt-10 grid max-w-md grid-cols-3 gap-3"
          >
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl border-2 border-line-soft bg-surface/60 p-3 backdrop-blur">
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-2xl font-extrabold sm:text-3xl">{s.n}</dd>
                <dd className="text-xs font-medium text-muted">{s.label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: 3 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 140, damping: 16, delay: 0.15 }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] border-2 border-line bg-brand" />
          <div className="relative overflow-hidden rounded-[2rem] border-2 border-line bg-surface-2">
            <Image
              src="/img/profile.png"
              alt={profile.name}
              width={480}
              height={560}
              priority
              className="aspect-[6/7] h-auto w-full object-cover"
            />
            <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-2xl border-2 border-line bg-surface/90 px-4 py-2 backdrop-blur">
              <span className="text-sm font-bold">{profile.location.split(" · ")[0]}, RS</span>
              <span className="font-mono text-xs text-brand">online ⚡</span>
            </div>
          </div>
          {ORBIT.map((o, i) => (
            <motion.div
              key={i}
              className={`absolute ${o.className}`}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + o.delay * 0.3, type: "spring" }}
            >
              <Bolt className="floaty h-full w-full" style={{ "--r": o.r, animationDelay: `${o.delay}s` } as React.CSSProperties} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/** Zig-zag cartoon strikes that crackle across the hero background. */
function StrikeLines() {
  const paths = [
    "M120 -10 L160 90 L130 100 L190 220 L150 230 L230 380",
    "M1180 -10 L1130 120 L1170 130 L1100 260 L1140 270 L1060 420",
  ];
  return (
    <svg className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-60" viewBox="0 0 1280 600" preserveAspectRatio="xMidYMid slice" aria-hidden>
      {paths.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          fill="none"
          stroke="var(--brand)"
          strokeWidth="5"
          strokeLinejoin="round"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: [0, 1, 1], opacity: [0, 1, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 4 + i * 2.5, delay: 1 + i * 1.7, ease: "easeOut" }}
        />
      ))}
    </svg>
  );
}
