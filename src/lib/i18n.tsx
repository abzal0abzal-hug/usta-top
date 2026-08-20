"use client";

import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { DICT, type DictShape, type Lang, pick, type L10n } from "./translations";

export type { Lang, L10n };
export { LANGS } from "./translations-meta";
export { pick, pickProfession, FAQ_ITEMS, SPEECH_LANG } from "./translations";

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: <S extends keyof DictShape>(section: S, key: keyof DictShape[S]) => string;
  pick: (entry: L10n) => string;
};

const LanguageContext = createContext<Ctx | null>(null);

const STORAGE_KEY = "ustatop-lang";

function translate<S extends keyof DictShape>(section: S, key: keyof DictShape[S], lang: Lang): string {
  const entry = DICT[section][key] as L10n;
  return pick(lang, entry);
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("ru");

  useEffect(() => {
    const saved = typeof window !== "undefined" ? (localStorage.getItem(STORAGE_KEY) as Lang | null) : null;
    if (saved && ["ru", "uz", "en"].includes(saved)) setLangState(saved);
  }, []);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem(STORAGE_KEY, l);
    } catch {
      /* noop */
    }
  }, []);

  const t = useCallback(<S extends keyof DictShape>(section: S, key: keyof DictShape[S]) => translate(section, key, lang), [lang]);
  const pickL = useCallback((entry: L10n) => pick(lang, entry), [lang]);

  return <LanguageContext.Provider value={{ lang, setLang, t, pick: pickL }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside LanguageProvider");
  return ctx;
}
