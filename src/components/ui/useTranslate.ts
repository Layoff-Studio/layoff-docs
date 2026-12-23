import { useMemo, useSyncExternalStore } from 'react';
import { getTranslate, type Translate } from '@/i18n';

const subscribe = () => () => {};
const readLanguage = () => document.documentElement.lang;
const serverLanguage = () => 'en';

/** `t()` in the language of the page. Islands are rendered before it is known, so they start in English. */
export function useTranslate(): Translate {
  const language = useSyncExternalStore(subscribe, readLanguage, serverLanguage);
  return useMemo(() => getTranslate(language), [language]);
}
