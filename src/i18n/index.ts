/** Interface texts by language. To add one: a file like `pt-br.ts`, and a line in `dictionaries`. */
import { en, type UiKey, type UiStrings } from './en';
import { ptBr } from './pt-br';

export type { UiKey, UiStrings } from './en';

const dictionaries: Record<string, UiStrings> = {
  en,
  'pt-br': ptBr,
};

export type Translate = (key: UiKey, values?: Record<string, string | number>) => string;

function findDictionary(locale: string): UiStrings {
  const code = locale.toLowerCase();
  return dictionaries[code] ?? dictionaries[code.split('-')[0]] ?? en;
}

/** `t()` for a BCP 47 language tag. Languages without a dictionary read in English. */
export function getTranslate(locale: string): Translate {
  const strings = findDictionary(locale);
  return (key, values = {}) => strings[key].replace(/\{(\w+)\}/g, (match, name) => String(values[name] ?? match));
}
