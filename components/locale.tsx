"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { UiMessages } from "@/lib/translations/en";
import type { LocalizedPhoto } from "@/lib/site-config";
import { languageNames, locales, type Locale } from "@/lib/locales";

const LocaleContext = createContext<{
  locale: Locale;
  ui: UiMessages;
  photos: LocalizedPhoto[];
} | null>(null);
export const useLocale = () => useContext(LocaleContext)!;

export function LocaleProvider({
  locale,
  ui,
  photos,
  children,
}: {
  locale: Locale;
  ui: UiMessages;
  photos: LocalizedPhoto[];
  children: ReactNode;
}) {
  return <LocaleContext value={{ locale, ui, photos }}>{children}</LocaleContext>;
}

export function LanguageSwitcher() {
  const { locale, ui } = useLocale();
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return (
    <label className="language-switcher">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <ellipse cx="12" cy="12" rx="4" ry="9" />
        <path d="M3 12h18" />
      </svg>
      <span>{ui.language}</span>
      <select
        aria-label={ui.language}
        disabled={!ready}
        value={locale}
        onChange={(event) => {
          const form = document.querySelector<HTMLFormElement>("#enquiry-form");
          const hasDraft =
            form && Array.from(new FormData(form)).some(([name, value]) =>
              name === "service" ? value !== "both" : value !== "",
            );
          if (hasDraft && !window.confirm(ui.form.discardDraft)) return;
          window.location.assign(
            `/${event.target.value}${window.location.hash}`,
          );
        }}
        dir="ltr"
      >
        {locales.map((language) => (
          <option value={language} lang={language} key={language}>
            {languageNames[language]}
          </option>
        ))}
      </select>
    </label>
  );
}
