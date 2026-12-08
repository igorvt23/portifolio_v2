"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "@/data/projects";
import { dictionaries, locales, type Dict } from "@/i18n/dictionaries";

type Theme = "light" | "dark";
export type AchievementId = keyof Dict["game"]["list"];
export const ACHIEVEMENTS: AchievementId[] = ["firstBolt", "storm", "charged", "polyglot", "nightOwl", "curious", "chatter", "explorer"];

type Ctx = {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: Dict;
  theme: Theme;
  toggleTheme: () => void;
  unlocked: AchievementId[];
  unlock: (id: AchievementId) => void;
  toast: AchievementId | null;
  chatOpen: boolean;
  setChatOpen: (v: boolean) => void;
};

const PrefsContext = createContext<Ctx | null>(null);

const LS_LOCALE = "iv:locale";
const LS_THEME = "iv:theme";
const LS_ACH = "iv:achievements";

function readJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("pt");
  const [theme, setTheme] = useState<Theme>("dark");
  const [unlocked, setUnlocked] = useState<AchievementId[]>([]);
  const [toast, setToast] = useState<AchievementId | null>(null);
  const [chatOpen, setChatOpen] = useState(false);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Hydrate from storage / system once on the client (the server render cannot know these).
  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect */
    const storedLocale = localStorage.getItem(LS_LOCALE) as Locale | null;
    if (storedLocale && locales.includes(storedLocale)) setLocaleState(storedLocale);
    setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
    const ach = readJSON<string[]>(LS_ACH, []).filter((a): a is AchievementId => (ACHIEVEMENTS as string[]).includes(a));
    setUnlocked(ach);
    /* eslint-enable react-hooks/set-state-in-effect */

    // Follow the system theme while the user has not picked one.
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      if (localStorage.getItem(LS_THEME)) return;
      const next: Theme = mq.matches ? "dark" : "light";
      document.documentElement.dataset.theme = next;
      setTheme(next);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale === "pt" ? "pt-BR" : locale;
  }, [locale]);

  const unlock = useCallback((id: AchievementId) => {
    setUnlocked((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      try {
        localStorage.setItem(LS_ACH, JSON.stringify(next));
      } catch {}
      setToast(id);
      if (toastTimer.current) clearTimeout(toastTimer.current);
      toastTimer.current = setTimeout(() => setToast(null), 3200);
      return next;
    });
  }, []);

  const setLocale = useCallback(
    (l: Locale) => {
      setLocaleState(l);
      try {
        localStorage.setItem(LS_LOCALE, l);
      } catch {}
      if (l !== "pt") unlock("polyglot");
    },
    [unlock],
  );

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: Theme = prev === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem(LS_THEME, next);
      } catch {}
      return next;
    });
    unlock("nightOwl");
  }, [unlock]);

  const value = useMemo<Ctx>(
    () => ({ locale, setLocale, t: dictionaries[locale], theme, toggleTheme, unlocked, unlock, toast, chatOpen, setChatOpen }),
    [locale, setLocale, theme, toggleTheme, unlocked, unlock, toast, chatOpen],
  );

  return <PrefsContext.Provider value={value}>{children}</PrefsContext.Provider>;
}

export function usePrefs() {
  const ctx = useContext(PrefsContext);
  if (!ctx) throw new Error("usePrefs must be used inside <Providers>");
  return ctx;
}
