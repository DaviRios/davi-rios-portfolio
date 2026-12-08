export const locales = ["pt", "en", "es"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "pt";

export const localeMeta: Record<Locale, { label: string; name: string; htmlLang: string; ogLocale: string; path: string }> = {
  pt: { label: "PT", name: "Português (Brasil)", htmlLang: "pt-BR", ogLocale: "pt_BR", path: "/" },
  en: { label: "EN", name: "English", htmlLang: "en", ogLocale: "en_US", path: "/en" },
  es: { label: "ES", name: "Español", htmlLang: "es", ogLocale: "es_ES", path: "/es" },
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
