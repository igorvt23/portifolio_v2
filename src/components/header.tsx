"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, Moon, Sun, Trophy, X } from "lucide-react";
import { Bolt } from "./bolt";
import { ACHIEVEMENTS, usePrefs } from "./providers";
import { locales } from "@/i18n/dictionaries";
import { AchievementsPanel } from "./achievements";

const FLAGS = { pt: "PT", en: "EN", es: "ES" } as const;

export function Header() {
  const { t, locale, setLocale, theme, toggleTheme, unlocked } = usePrefs();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [trophies, setTrophies] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#ia", label: t.nav.ai },
    { href: "#manuais", label: t.nav.manual },
    { href: "#certificados", label: t.nav.certs },
    { href: "#sobre", label: t.nav.about },
    { href: "#contato", label: t.nav.contact },
  ];
  const level = 1 + Math.floor((unlocked.length / ACHIEVEMENTS.length) * 5);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full border-2 px-3 py-2 transition-all duration-300 sm:px-4 ${
          scrolled ? "border-line bg-surface/85 shadow-[4px_4px_0_0_var(--shadow)] backdrop-blur-md" : "border-transparent bg-transparent"
        }`}
        aria-label="Principal"
      >
        <a href="#inicio" className="group flex items-center gap-2 font-display text-lg font-extrabold tracking-tight">
          <Bolt className="h-7 w-5 transition-transform group-hover:-rotate-12 group-hover:scale-110" />
          <span className="whitespace-nowrap">
            Igor<span className="hidden sm:inline"> Viana</span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="rounded-full px-3 py-1.5 text-sm font-semibold text-muted transition-colors hover:bg-surface-2 hover:text-fg">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          <div className="relative">
            <button
              type="button"
              onClick={() => setTrophies((v) => !v)}
              className="flex h-9 items-center gap-1.5 rounded-full border-2 border-line bg-surface px-2.5 text-xs font-bold transition-transform hover:-translate-y-0.5"
              aria-expanded={trophies}
              aria-label={`${t.game.achievements}: ${unlocked.length}/${ACHIEVEMENTS.length}`}
            >
              <Trophy className="h-4 w-4 text-brand" aria-hidden />
              <span className="hidden sm:inline">{t.game.level} {level}</span>
              <span className="sm:hidden">{unlocked.length}</span>
            </button>
            <AnimatePresence>{trophies && <AchievementsPanel onClose={() => setTrophies(false)} />}</AnimatePresence>
          </div>

          <div role="group" aria-label={t.a11y.lang} className="flex h-9 items-center rounded-full border-2 border-line bg-surface p-0.5">
            {locales.map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLocale(l)}
                aria-pressed={locale === l}
                className={`h-7 rounded-full px-2 text-[11px] font-extrabold transition-colors ${
                  locale === l ? "bg-brand text-brand-fg" : "text-muted hover:text-fg"
                }`}
              >
                {FLAGS[l]}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={t.a11y.theme}
            className="grid h-9 w-9 place-items-center rounded-full border-2 border-line bg-surface transition-transform hover:rotate-12"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ y: -12, opacity: 0, rotate: -90 }}
                animate={{ y: 0, opacity: 1, rotate: 0 }}
                exit={{ y: 12, opacity: 0, rotate: 90 }}
                transition={{ duration: 0.2 }}
              >
                {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </motion.span>
            </AnimatePresence>
          </button>

          <button
            type="button"
            className="grid h-9 w-9 place-items-center rounded-full border-2 border-line bg-surface lg:hidden"
            onClick={() => setMenu((v) => !v)}
            aria-expanded={menu}
            aria-label={t.a11y.menu}
          >
            {menu ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menu && (
          <motion.ul
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="toon mx-auto mt-2 grid max-w-6xl gap-1 p-2 lg:hidden"
          >
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setMenu(false)} className="block rounded-xl px-4 py-3 font-semibold hover:bg-surface-2">
                  {l.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
