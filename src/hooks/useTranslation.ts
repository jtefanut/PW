"use client";

import { useState, useEffect, useCallback } from "react";
import { Locale, t } from "@/lib/i18n";

export function useTranslation() {
  const [locale, setLocale] = useState<Locale>("ro");

  useEffect(() => {
    const saved = localStorage.getItem("es-locale") as Locale | null;
    if (saved && (saved === "ro" || saved === "en")) {
      setLocale(saved);
    }
  }, []);

  const changeLocale = useCallback((newLocale: Locale) => {
    setLocale(newLocale);
    localStorage.setItem("es-locale", newLocale);
  }, []);

  return {
    t: (key: string) => t(key, locale),
    locale,
    changeLocale,
    isEnglish: locale === "en",
  };
}
