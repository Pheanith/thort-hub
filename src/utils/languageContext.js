import { createContext, useContext } from 'react';

export const LanguageContext = createContext({
  lang: 'en',
  setLang: () => {},
  toggleLanguage: () => {},
  t: (key) => key
});

export function useLanguage() {
  return useContext(LanguageContext);
}
