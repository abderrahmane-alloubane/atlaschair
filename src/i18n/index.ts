import { createI18n } from "vue-i18n";
import ar from "../locales/ar.json";
import en from "../locales/en.json";
import fr from "../locales/fr.json";

export type Locale = "en" | "fr" | "ar";
export const locales: Locale[] = ["en", "fr", "ar"];

// Placeholder: vue-i18n setup. Messages are currently empty.
export const i18n = createI18n({
  legacy: false,
  locale: "fr",
  fallbackLocale: "fr",
  globalInjection: true,
  messages: { en, fr, ar },
});

// Placeholder: Arabic switches the document to RTL.
export function applyDocumentLocale(locale: Locale) {
  document.documentElement.lang = locale;
  document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
}
