"use client";

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react";
import { Locale, t } from "@/lib/i18n";

interface LocaleContextType {
  locale: Locale;
  changeLocale: (locale: Locale) => void;
  t: (key: string) => string;
}

const LocaleContext = createContext<LocaleContextType | undefined>(undefined);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("ro");

  useEffect(() => {
    const saved = localStorage.getItem("es-locale") as Locale | null;
    if (saved === "ro" || saved === "en") {
      setLocale(saved);
    }
  }, []);

  const changeLocale = useCallback((newLocale: Locale) => {
    setLocale(newLocale);
    localStorage.setItem("es-locale", newLocale);
  }, []);

  const translate = useCallback((key: string) => t(key, locale), [locale]);

  return (
    <LocaleContext.Provider value={{ locale, changeLocale, t: translate }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error("useLocale must be used within a LocaleProvider");
  }
  return context;
}
