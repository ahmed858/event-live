"use client";

import { useEffect, useState } from "react";

// نوع اللغة
export type Locale = "en" | "ar";

// hook الرئيسي
export function useSimpleTranslation(defaultLocale: Locale = "en") {
  const [locale, setLocale] = useState<Locale>(
    (typeof window !== "undefined" &&
      (localStorage.getItem("locale") as Locale)) ||
      defaultLocale
  );
  const [translations, setTranslations] = useState<Record<string, string>>({});

  // تحميل ملف CSV مرة واحدة عند تغيير اللغة
  useEffect(() => {
    if (locale === "ar") {
      fetch("/locales/translations.csv")
        .then((res) => res.text())
        .then((csv) => {
          const lines = csv.split("\n").slice(1); // تخطي العنوان
          const dict: Record<string, string> = {};

          for (const line of lines) {
            const [en, ar] = line.split(",");
            if (en && ar) dict[en.trim()] = ar.trim();
          }

          setTranslations(dict);
        })
        .catch((err) => console.error("Error loading translations:", err));
    } else {
      setTranslations({});
    }
  }, [locale]);

  // دالة الترجمة
  const t = (text: string) => {
    if (locale === "ar" && translations[text]) {
      return translations[text];
    }
    return text;
  };

  // تغيير اللغة
  const changeLocale = (newLocale: Locale) => {
    setLocale(newLocale);
    if (typeof window !== "undefined") {
      localStorage.setItem("locale", newLocale);
      document.documentElement.dir = newLocale === "ar" ? "rtl" : "ltr";
      document.documentElement.lang = newLocale;
    }
  };

  return {
    t,
    locale,
    setLocale: changeLocale,
    isRTL: locale === "ar",
  };
}
