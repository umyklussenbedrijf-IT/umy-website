import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Lang } from "./content";

type Ctx = { lang: Lang; setLang: (l: Lang) => void; toggle: () => void };

const LangContext = createContext<Ctx>({ lang: "nl", setLang: () => {}, toggle: () => {} });

const getInitial = (): Lang => {
  const stored = localStorage.getItem("umy-lang");
  if (stored === "nl" || stored === "en") return stored;
  return navigator.language.toLowerCase().startsWith("en") ? "en" : "nl";
};

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("nl");

  useEffect(() => {
    setLangState(getInitial());
  }, []);

  useEffect(() => {
    localStorage.setItem("umy-lang", lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (l: Lang) => setLangState(l);
  const toggle = () => setLangState((l) => (l === "nl" ? "en" : "nl"));

  return <LangContext.Provider value={{ lang, setLang, toggle }}>{children}</LangContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export const useLang = () => useContext(LangContext);
