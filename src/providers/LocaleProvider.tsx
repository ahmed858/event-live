'use client';

import { ReactNode, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import '@/i18n/config'; // Initialize i18next

export function LocaleProvider({ children }: { children: ReactNode }) {
  const { i18n } = useTranslation();

  // Effect to update document attributes when language changes
  useEffect(() => {
    const handleLanguageChange = (lng: string) => {
      if (typeof window !== 'undefined') {
        document.documentElement.dir = lng === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.lang = lng;
      }
    };

    // Set initial language
    handleLanguageChange(i18n.language);

    // Listen for language changes
    i18n.on('languageChanged', handleLanguageChange);

    return () => {
      i18n.off('languageChanged', handleLanguageChange);
    };
  }, [i18n]);

  return <>{children}</>;
}

// Helper hook for easier usage
export function useLocaleContext() {
  const { i18n } = useTranslation();
  
  return {
    locale: i18n.language as 'ar' | 'en',
    setLocale: (locale: 'ar' | 'en') => i18n.changeLanguage(locale)
  };
}
