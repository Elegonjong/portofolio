import { createContext, useContext } from 'react';

export const LanguageContext = createContext({
  language: 'id',
  setLanguage: () => {},
  toggleLanguage: () => {},
  t: (v) => v,
  tArray: (v) => (Array.isArray(v) ? v : [])
});

export function useLanguage() {
  return useContext(LanguageContext);
}
