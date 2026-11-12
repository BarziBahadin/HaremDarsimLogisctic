"use client";

import { createContext, useContext, type ReactNode } from "react";
import { enUi } from "@/lib/translations/en-ui";
import type { UiMessages } from "@/lib/translations/en";
import { languageNames, locales, type Locale } from "@/lib/locales";

const LocaleContext = createContext<{ locale: Locale; ui: UiMessages }>({
  locale: "en",
  ui: enUi,
});
export const useLocale = () => useContext(LocaleContext);

export function LocaleProvider({
  locale,
  ui,
  children,
}: {
  locale: Locale;
  ui: UiMessages;
  children: ReactNode;
}) {
  return <LocaleContext value={{ locale, ui }}>{children}</LocaleContext>;
}

export function LanguageSwitcher() {
  const { locale, ui } = useLocale();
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
        value={locale}
        onChange={(event) => {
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
