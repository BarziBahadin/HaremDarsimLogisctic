export const locales = ["en", "ar", "tr"] as const;
export type Locale = (typeof locales)[number];
export const languageNames: Record<Locale, string> = {
  en: "English",
  ar: "العربية",
  tr: "Türkçe",
};
export function isLocale(value: string): value is Locale {
  return locales.some((locale) => locale === value);
}
