"use client";

import { useTranslation as useReactI18next } from "react-i18next";

export interface TranslationHook {
  t: (key: string, params?: Record<string, any>) => string;
  tRaw: (key: string) => any;
  locale: string;
  setLocale: (locale: string) => void;
  isRTL: boolean;
  // You can easily add more custom properties here
  formatCurrency?: (amount: number) => string;
  formatDate?: (date: Date) => string;
}

export function useTranslation(namespace?: string): TranslationHook {
  const { t: originalT, i18n } = useReactI18next();

  // Custom translation function that handles parameters and fallbacks
  const t = (key: string, params?: Record<string, any>): string => {
    try {
      const fullKey = namespace ? `${namespace}.${key}` : key;
      const result = originalT(fullKey, params);
      // If translation is missing, react-i18next returns the key itself
      return result;
    } catch (error) {
      console.warn(
        `Translation missing for key: ${
          namespace ? `${namespace}.${key}` : key
        }`
      );
      return key;
    }
  };

  // Raw translation function that returns the actual object/array
  const tRaw = (key: string): any => {
    try {
      const fullKey = namespace ? `${namespace}.${key}` : key;
      return originalT(fullKey, { returnObjects: true });
    } catch (error) {
      console.warn(
        `Translation missing for key: ${
          namespace ? `${namespace}.${key}` : key
        }`
      );
      return null;
    }
  };

  const setLocale = (locale: string) => {
    i18n.changeLanguage(locale);
    // Custom logic: Update document attributes when locale changes
    if (typeof window !== "undefined") {
      document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
      document.documentElement.lang = locale;
    }
  };

  return {
    t,
    tRaw,
    locale: i18n.language,
    setLocale,
    isRTL: i18n.language === "ar",
  };
}

// For backward compatibility - static versions
export function getTranslation(
  locale: string,
  key: string,
  params?: Record<string, string | number>
) {
  // This would need to be implemented with i18n instance if needed
  // For now, return the key as fallback
  return key;
}

export function getRawTranslation(locale: string, key: string) {
  // This would need to be implemented with i18n instance if needed
  return null;
}

export function getStaticTranslation(
  key: string,
  locale: string = "ar",
  params?: Record<string, string | number>
) {
  return getTranslation(locale, key, params);
}

export function getStaticRawTranslation(key: string, locale: string = "ar") {
  return getRawTranslation(locale, key);
}

// Export useLocale for backward compatibility
export function useLocale() {
  const { locale, setLocale } = useTranslation();
  return { locale, setLocale };
}
