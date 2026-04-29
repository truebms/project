import React, { createContext, useContext, useState } from 'react';
import { translations } from './translations';

const LanguageContext = createContext();

export const LANGUAGES = [
  { code: 'tr', label: 'Türkçe', flag: '🇹🇷' },
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'de', label: 'Deutsch', flag: '🇩🇪' },
  { code: 'es', label: 'Español', flag: '🇪🇸' },
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'it', label: 'Italiano', flag: '🇮🇹' },
  { code: 'ko', label: '한국어', flag: '🇰🇷' },
  { code: 'ja', label: '日本語', flag: '🇯🇵' },
  { code: 'ru', label: 'Русский', flag: '🇷🇺' },
  { code: 'ar', label: 'العربية', flag: '🇸🇦' },
  { code: 'zh', label: '中文', flag: '🇨🇳' },
];

const detectLang = () => {
  const saved = localStorage.getItem('temurgen_lang');
  if (saved) return saved;
  const browserLang = (navigator.language || 'tr').split('-')[0].toLowerCase();
  const supported = ['tr', 'en', 'de', 'es', 'fr', 'it', 'ko', 'ja', 'ru', 'ar', 'zh'];
  return supported.includes(browserLang) ? browserLang : 'en';
};

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => detectLang());

  const handleSetLang = (code) => {
    localStorage.setItem('temurgen_lang', code);
    setLang(code);
  };

  const t = translations[lang] || translations['tr'];
  return (
    <LanguageContext.Provider value={{ lang, setLang: handleSetLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}