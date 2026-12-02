import { useCallback, useEffect, useState } from 'react';
import { LanguageContext } from './useLanguage';

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    try {
      const saved = window.localStorage.getItem('portfolio_language');
      return saved === 'en' ? 'en' : 'id';
    } catch {
      return 'id';
    }
  });

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      window.localStorage.setItem('portfolio_language', language);
    } catch {
      // ignore storage errors
    }
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'id' ? 'en' : 'id'));
  };

  /** Resolve a bilingual value: { id, en } -> string, or passthrough primitives */
  const t = useCallback(
    (value) => {
      if (value == null) return '';
      if (typeof value === 'object' && !Array.isArray(value) && ('id' in value || 'en' in value)) {
        return value[language] ?? value.id ?? '';
      }
      return value;
    },
    [language]
  );

  /** Resolve a bilingual array: { id: [...], en: [...] } -> string[] */
  const tArray = useCallback(
    (value) => {
      if (value == null) return [];
      if (Array.isArray(value)) return value;
      if (typeof value === 'object' && ('id' in value || 'en' in value)) {
        return value[language] ?? value.id ?? [];
      }
      return [];
    },
    [language]
  );

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t, tArray }}>
      {children}
    </LanguageContext.Provider>
  );
}
