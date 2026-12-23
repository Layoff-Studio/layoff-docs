/** Languages of the site: which one a page is in, its texts, and links that stay in it. */
import { siteConfig, type SiteConfig } from '@config/site';
import { getTranslate, type Translate } from '@/i18n';
import { stripBase, withBase } from './url';

export const defaultLocale = siteConfig.site.lang;

export const locales = [defaultLocale, ...(siteConfig.site.locales ?? []).map(({ code }) => code)];

/** Folder and URL segment of a language. The default one has none. */
export function getLocaleSlug(locale: string): string | undefined {
  return locale === defaultLocale ? undefined : locale.toLowerCase();
}

/** `getStaticPaths()` of a page that exists in every language, under `src/pages/[...locale]/`. */
export function getLocalePaths() {
  return locales.map((locale) => ({ params: { locale: getLocaleSlug(locale) } }));
}

export function getLocale(pathname: string): string {
  const segment = stripBase(pathname).split('/')[1]?.toLowerCase();
  return locales.find((locale) => segment && getLocaleSlug(locale) === segment) ?? defaultLocale;
}

/** The same page without the language: `/pt-br/docs/x` -> `/docs/x`. */
export function stripLocale(path: string): string {
  const slug = getLocaleSlug(getLocale(path));
  const plain = stripBase(path);
  return slug ? plain.slice(slug.length + 1) || '/' : plain;
}

/** Internal page links only: `/docs/x` -> `/pt-br/docs/x`. Files, anchors and other sites stay as they are. */
export function localizePath(path: string, locale: string): string {
  const slug = getLocaleSlug(locale);
  if (!slug || !/^\/(?!\/)/.test(path) || /\.[a-z0-9]{2,5}(?:[?#]|$)/i.test(path)) return path;
  if (getLocale(path) === locale) return path;
  return path === '/' ? `/${slug}/` : `/${slug}${path}`;
}

/** Name of a language, written in itself. */
export function getLocaleName(locale: string): string {
  const name = new Intl.DisplayNames([locale], { type: 'language' }).of(locale) ?? locale;
  return name.charAt(0).toLocaleUpperCase(locale) + name.slice(1);
}

function translateConfig(locale: string): SiteConfig {
  const translation = siteConfig.site.locales?.find(({ code }) => code === locale)?.translation;
  if (!translation) return siteConfig;

  return {
    ...siteConfig,
    site: { ...siteConfig.site, ...translation.site },
    manuals: siteConfig.manuals.map((manual) => ({ ...manual, ...translation.manuals?.[manual.id] })),
    nav: siteConfig.nav.map((item) => ({ ...item, ...translation.nav?.[item.href] })),
    sidebarSections: siteConfig.sidebarSections.map((section) => ({
      ...section,
      label: translation.sections?.[section.id] ?? section.label,
    })),
    footer: {
      note: translation.footer?.note ?? siteConfig.footer.note,
      links: siteConfig.footer.links.map((link) => ({
        ...link,
        label: translation.footer?.links?.[link.href] ?? link.label,
      })),
    },
  };
}

const configs = new Map(locales.map((locale) => [locale, translateConfig(locale)]));

export function getSiteConfig(locale: string): SiteConfig {
  return configs.get(locale) ?? siteConfig;
}

export interface I18n {
  locale: string;
  t: Translate;
  /** `siteConfig` with its texts in this language */
  config: SiteConfig;
  /** `withBase()` that also keeps the reader in this language */
  link: (path: string) => string;
}

/** Everything a component needs, from the address of the page: `getI18n(Astro.url)`. */
export function getI18n({ pathname }: Pick<URL, 'pathname'>): I18n {
  const locale = getLocale(pathname);
  return {
    locale,
    t: getTranslate(locale),
    config: getSiteConfig(locale),
    link: (path) => withBase(localizePath(path, locale)),
  };
}
