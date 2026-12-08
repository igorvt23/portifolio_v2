"use client";

import { motion } from "motion/react";
import { Bolt } from "./bolt";

export function SectionHeading({ kicker, title, desc, index }: { kicker: string; title: string; desc?: string; index: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
    >
      <div>
        <p className="mb-3 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.25em] text-brand">
          <span className="rounded-md border-2 border-line bg-surface px-1.5 py-0.5 text-fg">{index}</span>
          {kicker}
        </p>
        <h2 className="flex items-center gap-3 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
          {title}
          <Bolt className="h-10 w-7 -rotate-12" />
        </h2>
      </div>
      {desc && <p className="max-w-md text-muted md:text-right">{desc}</p>}
    </motion.div>
  );
}
