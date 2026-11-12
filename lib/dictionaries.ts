import { en } from "./translations/en";
import { ar } from "./translations/ar";
import { tr } from "./translations/tr";
import type { Locale } from "./locales";

const dictionaries = { en, ar, tr };
export const getDictionary = (locale: Locale) => dictionaries[locale];
