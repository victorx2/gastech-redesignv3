"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Locale } from "@/content/site";
import { messages } from "@/content/site";

type Messages = (typeof messages)[Locale];

type LangContextValue = {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: Messages;
};

const LangContext = createContext<LangContextValue | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("es");

  const setLocaleStable = useCallback((l: Locale) => {
    setLocale(l);
    if (typeof document !== "undefined") {
      document.documentElement.lang = l === "es" ? "es" : "en";
    }
  }, []);

  const value = useMemo<LangContextValue>(
    () => ({
      locale,
      setLocale: setLocaleStable,
      t: messages[locale],
    }),
    [locale, setLocaleStable],
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) {
    throw new Error("useLang must be used within LangProvider");
  }
  return ctx;
}
