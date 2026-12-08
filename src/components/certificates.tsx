"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Award, CalendarDays, GraduationCap } from "lucide-react";
import { Carousel } from "./carousel";
import { SectionHeading } from "./section-heading";
import { usePrefs } from "./providers";
import { certificates, type CertKind } from "@/data/certificates";

type Filter = "all" | CertKind;

export function Certificates() {
  const { t, locale } = usePrefs();
  const [filter, setFilter] = useState<Filter>("all");
  const list = certificates.filter((c) => filter === "all" || c.kind === filter);
  const hours = list.reduce((s, c) => s + c.hours, 0);
  const fmt = new Intl.DateTimeFormat(locale === "pt" ? "pt-BR" : locale, { month: "short", year: "numeric" });
  const filters: { id: Filter; label: string }[] = [
    { id: "all", label: t.certs.all },
    { id: "degree", label: t.certs.degree },
    { id: "course", label: t.certs.course },
  ];

  return (
    <section id="certificados" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <SectionHeading index="03" kicker={t.sections.certsKicker} title={t.sections.certsTitle} desc={t.sections.certsDesc} />

      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div role="tablist" aria-label={t.sections.certsTitle} className="flex gap-2">
          {filters.map((f) => (
            <button
              key={f.id}
              role="tab"
              aria-selected={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={`toon-btn px-4 py-2 text-sm ${filter === f.id ? "bg-brand text-brand-fg" : "bg-surface"}`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <p className="font-display text-lg font-extrabold">
          <motion.span key={hours} initial={{ scale: 1.4, color: "var(--brand-2)" }} animate={{ scale: 1, color: "var(--fg)" }} className="inline-block">
            {hours.toLocaleString()}
          </motion.span>{" "}
          <span className="text-sm font-semibold text-muted">{t.certs.total}</span>
        </p>
      </div>

      <Carousel key={filter} label={t.sections.certsTitle} slideClass="basis-[80%] sm:basis-1/2 lg:basis-1/4">
        {list.map((c) => {
          const Icon = c.kind === "degree" ? GraduationCap : Award;
          return (
            <motion.article
              key={c.id}
              whileHover={{ y: -5, rotate: 0.5 }}
              className="toon relative flex h-full min-h-56 flex-col overflow-hidden p-5"
            >
              <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-brand/15" />
              <div className="flex items-start justify-between gap-2">
                <span className="grid h-11 w-11 place-items-center rounded-xl border-2 border-line bg-brand text-brand-fg">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <span className="font-display text-3xl font-extrabold leading-none">
                  {c.hours}
                  <span className="text-base text-brand">{t.certs.hours}</span>
                </span>
              </div>
              <h3 className="mt-4 flex-1 font-display text-lg font-bold leading-snug">{c.title[locale]}</h3>
              <div className="mt-4 flex items-center justify-between gap-2 border-t-2 border-dashed border-line-soft pt-3 text-xs">
                <span className="font-bold">{c.issuer}</span>
                <span className="inline-flex items-center gap-1 text-muted">
                  <CalendarDays className="h-3.5 w-3.5" aria-hidden />
                  {fmt.format(new Date(c.date + "T12:00:00"))}
                </span>
              </div>
            </motion.article>
          );
        })}
      </Carousel>
    </section>
  );
}
