"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Award, CalendarDays, GraduationCap, Maximize2, X } from "lucide-react";
import { Carousel } from "./carousel";
import { SectionHeading } from "./section-heading";
import { usePrefs } from "./providers";
import { certificates, certImage, type Certificate, type CertKind } from "@/data/certificates";

type Filter = "all" | CertKind;

export function Certificates() {
  const { t, locale } = usePrefs();
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState<Certificate | null>(null);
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

      <Carousel key={filter} label={t.sections.certsTitle} slideClass="basis-[86%] sm:basis-1/2 lg:basis-1/3">
        {list.map((c) => {
          const Icon = c.kind === "degree" ? GraduationCap : Award;
          return (
            <motion.article key={c.id} whileHover={{ y: -5, rotate: 0.4 }} className="toon group flex h-full flex-col overflow-hidden">
              <button
                type="button"
                onClick={() => setOpen(c)}
                className="relative block aspect-[10/7] w-full overflow-hidden border-b-2 border-line bg-white"
                aria-label={`${t.certs.view}: ${c.title[locale]}`}
              >
                <Image
                  src={certImage(c)}
                  alt=""
                  fill
                  sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 86vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-0 grid place-items-center bg-black/0 opacity-0 transition-all group-hover:bg-black/35 group-hover:opacity-100">
                  <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#05070b] bg-white px-3 py-1.5 text-xs font-bold text-[#05070b]">
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden />
                    {t.certs.view}
                  </span>
                </span>
                <span className="absolute right-2 top-2 rounded-full border-2 border-[#05070b] bg-white px-2 py-0.5 font-display text-sm font-extrabold text-[#05070b]">
                  {c.hours}
                  {t.certs.hours}
                </span>
              </button>
              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-start gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border-2 border-line bg-brand text-brand-fg">
                    <Icon className="h-4 w-4" aria-hidden />
                  </span>
                  <h3 className="font-display font-bold leading-snug">{c.title[locale]}</h3>
                </div>
                <div className="mt-auto flex items-center justify-between gap-2 border-t-2 border-dashed border-line-soft pt-3 text-xs">
                  <span className="font-bold">{c.issuer}</span>
                  <span className="inline-flex items-center gap-1 text-muted">
                    <CalendarDays className="h-3.5 w-3.5" aria-hidden />
                    {fmt.format(new Date(c.date + "T12:00:00"))}
                  </span>
                </div>
              </div>
            </motion.article>
          );
        })}
      </Carousel>

      <AnimatePresence>{open && <Lightbox cert={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}

function Lightbox({ cert, onClose }: { cert: Certificate; onClose: () => void }) {
  const { t, locale } = usePrefs();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[80] grid place-items-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={cert.title[locale]}
    >
      <motion.figure
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.92, y: 10 }}
        transition={{ type: "spring", stiffness: 300, damping: 26 }}
        onClick={(e) => e.stopPropagation()}
        className="toon relative w-full max-w-4xl overflow-hidden"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t.a11y.close}
          autoFocus
          className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full border-2 border-[#05070b] bg-white text-[#05070b]"
        >
          <X className="h-5 w-5" />
        </button>
        <div className="relative aspect-[10/7] w-full bg-white">
          <Image src={certImage(cert)} alt={cert.title[locale]} fill sizes="(min-width:1024px) 900px, 95vw" className="object-contain" />
        </div>
        <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t-2 border-line px-5 py-3">
          <span className="font-display font-bold">{cert.title[locale]}</span>
          <span className="text-sm text-muted">
            {cert.issuer} · {cert.hours}
            {t.certs.hours}
          </span>
        </figcaption>
      </motion.figure>
    </motion.div>
  );
}
