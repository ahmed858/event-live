import i18n from "i18next";
import { initReactI18next } from "react-i18next";

// Import translations
import enTranslations from "@/locales/en.json";
import arTranslations from "@/locales/ar.json";

export type Locale = "ar" | "en";
export const locales: Locale[] = ["ar", "en"];
export const defaultLocale: Locale = "ar";

// i18next configuration
i18n
  .use(initReactI18next) // passes i18n down to react-i18next
  .init({
    resources: {
      en: {
        translation: enTranslations,
      },
      ar: {
        translation: arTranslations,
      },
    },
    lng: defaultLocale,
    fallbackLng: "en", // Fallback language

    interpolation: {
      escapeValue: false, // React already escapes values
    },

    // Client-side detection and caching
    detection: {
      order: ["localStorage", "navigator"],
      lookupLocalStorage: "i18nextLng",
      caches: ["localStorage"],
    },

    // Debugging (disable in production)
    debug: false,

    // Namespace configuration
    defaultNS: "translation",

    // React specific options
    react: {
      useSuspense: false, // Disable suspense for SSG compatibility
    },
  });

export default i18n;
