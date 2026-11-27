export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "es";

/** Cookie donde se guarda el idioma que eligió el visitante. */
export const LOCALE_COOKIE = "NEXT_LOCALE";

export const hasLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

/** Texto que cambia según el idioma, o igual en ambos (nombres propios, tecnologías...). */
export type Text = string | Record<Locale, string>;

export const tr = (text: Text, lang: Locale) => (typeof text === "string" ? text : text[lang]);
