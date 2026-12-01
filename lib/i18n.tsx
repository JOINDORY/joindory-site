"use client";

import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

export type Locale = "en" | "fr";

interface LocaleContextValue {
  locale: Locale;
  toggle: () => void;
}

const LocaleContext = createContext<LocaleContextValue>({
  locale: "en",
  toggle: () => {},
});

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("en");

  useEffect(() => {
    const saved = localStorage.getItem("dory-locale") as Locale | null;
    if (saved === "en" || saved === "fr") {
      setLocale(saved);
    } else if (navigator.language.startsWith("fr")) {
      setLocale("fr");
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const toggle = () => {
    setLocale((l) => {
      const next = l === "en" ? "fr" : "en";
      localStorage.setItem("dory-locale", next);
      return next;
    });
  };

  return (
    <LocaleContext.Provider value={{ locale, toggle }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  return useContext(LocaleContext);
}
