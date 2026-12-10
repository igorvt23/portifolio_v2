"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Bot, Code2, ExternalLink, GitCommitHorizontal, Hand, Lock, Timer } from "lucide-react";
import { Carousel } from "./carousel";
import { SectionHeading } from "./section-heading";
import { Bolt } from "./bolt";
import { usePrefs } from "./providers";
import { aiProjects, manualProjects, type Locale, type Project } from "@/data/projects";
import { profile } from "@/data/profile";
import type { Dict } from "@/i18n/dictionaries";
import type { RepoStats } from "@/lib/github";

export type StatsMap = Record<string, RepoStats>;

const DAY = 86_400_000;

/** Live URL that opens the app straight into its test profile. */
function portfolioUrl(p: Project) {
  const u = new URL(p.live!);
  u.search = p.demoQuery ?? "mode=portfolio";
  return u.toString();
}

function formatDuration(s: RepoStats, t: Dict["project"]) {
  const days = Math.max(1, Math.round((Date.parse(s.lastCommit) - Date.parse(s.firstCommit)) / DAY) + 1);
  if (days === 1) return t.sameDay;
  if (days < 60) return `${days} ${t.days}`;
  const months = Math.round(days / 30.4);
  return `${months} ${months === 1 ? t.month : t.months}`;
}

function formatRange(s: RepoStats, locale: Locale) {
  const fmt = new Intl.DateTimeFormat(locale === "pt" ? "pt-BR" : locale, { month: "short", year: "numeric" });
  const a = fmt.format(new Date(s.firstCommit));
  const b = fmt.format(new Date(s.lastCommit));
  return a === b ? a : `${a} → ${b}`;
}

function ProjectCard({ p, stats }: { p: Project; stats?: RepoStats }) {
  const { t, locale, unlock } = usePrefs();
  const isAI = p.madeWith === "ai";
  const code = `${profile.github}/${p.repo}`;

  return (
    <motion.article
      whileHover={{ y: -6, rotate: -0.4 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="toon group flex h-full flex-col overflow-hidden"
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b-2 border-line bg-surface-2">
        {p.image && p.imageKind === "phone" ? (
          <div className="halftone absolute inset-0 flex items-end justify-center bg-[radial-gradient(circle_at_50%_30%,var(--glow),transparent_65%)]">
            <div className="relative h-[92%] w-[42%] translate-y-6 overflow-hidden rounded-t-[1.6rem] border-[3px] border-b-0 border-line bg-black shadow-[6px_0_0_0_var(--shadow)] transition-transform duration-500 group-hover:translate-y-3">
              <Image src={p.image} alt={p.title} fill sizes="200px" className="object-cover object-top" />
            </div>
          </div>
        ) : p.image ? (
          <Image
            src={p.image}
            alt={p.title}
            fill
            sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 86vw"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            className="halftone absolute inset-0 grid place-items-center"
            style={{ background: `radial-gradient(circle at 30% 20%, ${p.accent ?? "var(--brand)"}55, transparent 60%), var(--surface-2)` }}
          >
            <div className="flex items-center gap-3">
              <Bolt className="h-16 w-11 -rotate-12 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110" />
              <span className="font-display text-3xl font-extrabold tracking-tight">{p.title}</span>
            </div>
          </div>
        )}
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          <span
            className={`inline-flex items-center gap-1 rounded-full border-2 border-line px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wide ${
              isAI ? "bg-brand text-brand-fg" : "bg-surface text-fg"
            }`}
          >
            {isAI ? <Bot className="h-3.5 w-3.5" aria-hidden /> : <Hand className="h-3.5 w-3.5" aria-hidden />}
            {isAI ? t.project.ai : t.project.manual}
          </span>
          {p.status && (
            <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-line bg-surface px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wide">
              <span className={`h-2 w-2 rounded-full ${p.status === "live" ? "bg-emerald-500" : "bg-amber-400"}`} />
              {p.status === "live" ? t.project.live : t.project.building}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl font-extrabold tracking-tight">{p.title}</h3>

        {stats && (
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-semibold" title={t.project.duration}>
            <span className="inline-flex items-center gap-1 rounded-lg bg-surface-2 px-2 py-1 text-brand">
              <Timer className="h-3.5 w-3.5" aria-hidden />
              <span className="sr-only">{t.project.duration}: </span>
              {formatDuration(stats, t.project)}
            </span>
            <span className="inline-flex items-center gap-1 rounded-lg bg-surface-2 px-2 py-1 text-muted">
              <GitCommitHorizontal className="h-3.5 w-3.5" aria-hidden />
              {stats.commits} {t.project.commits}
            </span>
            <span className="text-muted">{formatRange(stats, locale)}</span>
          </div>
        )}

        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{p.description[locale]}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tecnologias">
          {p.techs.map((tech) => (
            <li key={tech} className="rounded-md border border-line-soft bg-surface-2 px-2 py-0.5 font-mono text-[11px] font-medium">
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap gap-2">
          {p.live && (
            <a
              href={portfolioUrl(p)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => unlock("curious")}
              className="toon-btn flex-1 bg-brand px-4 py-2.5 text-sm text-brand-fg"
              title={t.project.demoNote}
            >
              <ExternalLink className="h-4 w-4" aria-hidden />
              {t.project.openSite}
            </a>
          )}
          {stats?.isPublic === false ? (
            <span
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border-2 border-dashed border-line-soft px-4 py-2.5 text-sm font-bold text-muted"
              title={t.project.privateNote}
            >
              <Lock className="h-4 w-4" aria-hidden />
              {t.project.privateCode}
            </span>
          ) : (
            <a
              href={code}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => unlock("curious")}
              className="toon-btn flex-1 bg-surface px-4 py-2.5 text-sm"
            >
              <Code2 className="h-4 w-4" aria-hidden />
              {t.project.openCode}
            </a>
          )}
        </div>
        {p.live && <p className="mt-2 text-[11px] text-muted">{t.project.demoNote}</p>}
      </div>
    </motion.article>
  );
}

export function AIProjects({ stats }: { stats: StatsMap }) {
  const { t } = usePrefs();
  return (
    <section id="ia" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <SectionHeading index="01" kicker={t.sections.aiKicker} title={t.sections.aiTitle} desc={t.sections.aiDesc} />
      <Carousel label={t.sections.aiTitle}>
        {aiProjects.map((p) => (
          <ProjectCard key={p.id} p={p} stats={stats[p.id]} />
        ))}
      </Carousel>
    </section>
  );
}

export function ManualProjects({ stats }: { stats: StatsMap }) {
  const { t } = usePrefs();
  return (
    <section id="manuais" className="relative py-20">
      <div className="halftone absolute inset-0 -z-10 bg-bg-soft" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading index="02" kicker={t.sections.manualKicker} title={t.sections.manualTitle} desc={t.sections.manualDesc} />
        <Carousel label={t.sections.manualTitle}>
          {manualProjects.map((p) => (
            <ProjectCard key={p.id} p={p} stats={stats[p.id]} />
          ))}
        </Carousel>
      </div>
    </section>
  );
}
