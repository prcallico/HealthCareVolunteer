import { useContext } from 'react';
import { LangContext } from '../context/LangContext';

/** Returns { lang, setLang, toggleLang, tx } */
export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used inside <LangProvider>');
  return ctx;
}
