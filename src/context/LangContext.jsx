/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useCallback } from 'react';
import { t } from '../i18n';

export const LangContext = createContext(null);

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try { return localStorage.getItem('hcv_lang') || 'en'; }
    catch { return 'en'; }
  });

  const setLang = useCallback((newLang) => {
    setLangState(newLang);
    try { localStorage.setItem('hcv_lang', newLang); }
    catch { /* storage unavailable */ }
    document.documentElement.lang = newLang;
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === 'en' ? 'es' : 'en');
  }, [lang, setLang]);

  const tx = t[lang];

  return (
    <LangContext.Provider value={{ lang, setLang, toggleLang, tx }}>
      {children}
    </LangContext.Provider>
  );
}
