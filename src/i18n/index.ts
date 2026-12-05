import type { Locale } from "./config";
import en, { type Dict } from "./en";
import fa from "./fa";

const dictionaries: Record<Locale, Dict> = { en, fa };

export const getDictionary = (locale: Locale): Dict => dictionaries[locale];
export type { Dict };
