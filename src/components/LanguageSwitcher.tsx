"use client";

import { useLocale } from "@/contexts/LocaleContext";

export default function LanguageSwitcher() {
  const { locale, changeLocale } = useLocale();

  return (
    <div className="flex items-center gap-1 border border-border rounded-lg overflow-hidden">
      <button
        onClick={() => changeLocale("ro")}
        className={`px-3 py-1.5 text-xs font-medium transition-all duration-200 ${
          locale === "ro"
            ? "bg-accent text-white"
            : "text-text-secondary hover:bg-card hover:text-text-primary"
        }`}
        aria-pressed={locale === "ro"}
      >
        RO
      </button>
      <button
        onClick={() => changeLocale("en")}
        className={`px-3 py-1.5 text-xs font-medium transition-all duration-200 ${
          locale === "en"
            ? "bg-accent text-white"
            : "text-text-secondary hover:bg-card hover:text-text-primary"
        }`}
        aria-pressed={locale === "en"}
      >
        EN
      </button>
    </div>
  );
}
