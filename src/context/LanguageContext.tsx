import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Language, LocalizedText } from '../types';

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (text: LocalizedText) => string;
  tList: (list: { az: string[]; en: string[]; ru: string[] }) => string[];
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

const STORAGE_KEY = 'hidro_lang';

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as Language | null;
      if (saved === 'az' || saved === 'en' || saved === 'ru') return saved;
    } catch {
      // ignore storage access errors
    }
    return 'az';
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore
    }
  }, [lang]);

  const setLang = (next: Language) => setLangState(next);

  const t = (text: LocalizedText) => text[lang] || text.az;
  const tList = (list: { az: string[]; en: string[]; ru: string[] }) => list[lang] || list.az;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, tList }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
};
