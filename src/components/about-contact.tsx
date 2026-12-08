"use client";

import { motion } from "motion/react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { SectionHeading } from "./section-heading";
import { Bolt } from "./bolt";
import { usePrefs } from "./providers";
import { profile, skills } from "@/data/profile";

export function About() {
  const { t } = usePrefs();
  const groups = Object.entries(skills) as [keyof typeof skills, readonly string[]][];
  return (
    <section id="sobre" className="relative py-20">
      <div className="halftone absolute inset-0 -z-10 bg-bg-soft" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading index="04" kicker={t.sections.aboutKicker} title={t.sections.aboutTitle} />
        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="toon space-y-4 p-6 text-lg leading-relaxed sm:p-8"
          >
            <p>{t.about.p1}</p>
            <p className="text-muted">{t.about.p2}</p>
            <p className="text-muted">{t.about.p3}</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="toon p-6 sm:p-8"
          >
            <h3 className="mb-5 font-display text-2xl font-extrabold">{t.about.skills}</h3>
            <div className="space-y-5">
              {groups.map(([key, list]) => (
                <div key={key}>
                  <p className="mb-2 font-mono text-xs font-bold uppercase tracking-widest text-brand">{t.about.groups[key]}</p>
                  <ul className="flex flex-wrap gap-2">
                    {list.map((s) => (
                      <li
                        key={s}
                        className="rounded-full border-2 border-line bg-surface-2 px-3 py-1 text-sm font-semibold transition-colors hover:bg-brand hover:text-brand-fg"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function GitHubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.9 10.9 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.81 1.18 1.83 1.18 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}
function LinkedInIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}
function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  );
}

export function Contact() {
  const { t, setChatOpen } = usePrefs();
  const links = [
    { href: profile.linkedin, label: "LinkedIn", handle: "in/igor-viana-tomaz", Icon: LinkedInIcon },
    { href: profile.github, label: "GitHub", handle: `@${profile.githubUser}`, Icon: GitHubIcon },
    { href: profile.instagram, label: "Instagram", handle: profile.instagramHandle, Icon: InstagramIcon },
  ];
  return (
    <section id="contato" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <div className="toon relative overflow-hidden bg-brand p-8 text-brand-fg sm:p-12">
        <div className="halftone absolute inset-0 opacity-40" />
        <Bolt tone="white" className="floaty absolute -right-4 -top-6 h-48 w-32 opacity-90 sm:right-10" style={{ "--r": "14deg" } as React.CSSProperties} />
        <div className="relative max-w-2xl">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] opacity-80">05 · {t.sections.contactKicker}</p>
          <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-6xl">{t.sections.contactTitle}</h2>
          <p className="mt-4 text-lg opacity-90">{t.sections.contactDesc}</p>
        </div>
        <div className="relative mt-10 grid gap-3 sm:grid-cols-3">
          {links.map(({ href, label, handle, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-2xl border-2 border-[#05070b] bg-white p-4 text-[#05070b] shadow-[4px_4px_0_0_#05070b] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
            >
              <Icon className="h-7 w-7" />
              <span className="flex-1">
                <span className="block font-bold">{label}</span>
                <span className="block text-xs text-slate-600">{handle}</span>
              </span>
              <ArrowUpRight className="h-5 w-5 transition-transform group-hover:rotate-45" aria-hidden />
            </a>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setChatOpen(true)}
          className="relative mt-6 inline-flex items-center gap-2 text-sm font-bold underline decoration-2 underline-offset-4"
        >
          <MessageCircle className="h-4 w-4" aria-hidden />
          {t.hero.ctaChat}
        </button>
      </div>
    </section>
  );
}

export function Footer() {
  const { t } = usePrefs();
  return (
    <footer className="border-t-2 border-line-soft px-4 py-8 text-center text-sm text-muted">
      <p className="flex items-center justify-center gap-2">
        <Bolt className="h-5 w-3.5" /> {t.footer.made}
      </p>
      <p className="mt-1">
        © 2026 {profile.name}. {t.footer.rights}
      </p>
    </footer>
  );
}
