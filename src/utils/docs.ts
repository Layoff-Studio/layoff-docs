import { getCollection, type CollectionEntry } from 'astro:content';
import { siteConfig, type ManualProjectConfig } from '@config/site';
import { defaultLocale, getLocaleSlug, getSiteConfig, locales } from './i18n';

export type DocEntry = CollectionEntry<'docs'>;

export interface SidebarItem {
  id: string;
  slug: string;
  title: string;
  badge?: string;
  order: number;
  manual: string;
  description: string;
}

export interface SidebarGroup {
  id: string;
  label: string;
  order: number;
  items: SidebarItem[];
}

/** Language of a doc, from its folder: `pt-br/guides/setup` -> `pt-BR`. */
export function getDocLocale(docId: string): string {
  return locales.find((locale) => {
    const slug = getLocaleSlug(locale);
    return slug !== undefined && docId.startsWith(`${slug}/`);
  }) ?? defaultLocale;
}

/** Id of a doc without its language: the same for every translation of a page. */
export function getDocKey(docId: string): string {
  const slug = getLocaleSlug(getDocLocale(docId));
  return slug ? docId.slice(slug.length + 1) : docId;
}

/** Route slug of a doc (`guides/index` -> `guides`). A root `index` keeps its own page. */
export function docSlug(docId: string): string {
  return getDocKey(docId).replace(/\/index$/, '');
}

export function docHref(docId: string): string {
  return `/docs/${docSlug(docId)}`;
}

/**
 * Manual a doc belongs to. Docs without `manual`, or pointing to an id that is no
 * longer registered, fall back to the first manual instead of vanishing.
 */
export function getDocManualId(doc: DocEntry): string {
  const { manual } = doc.data;
  if (manual && siteConfig.manuals.some((m) => m.id === manual)) return manual;
  return siteConfig.manuals[0]?.id ?? 'main';
}

/** Path of the source file relative to the `docs` folder, extension included. */
export function docSourcePath(doc: DocEntry): string {
  const filePath = doc.filePath?.replaceAll('\\', '/');
  return filePath?.split('content/docs/')[1] ?? `${doc.id}.mdx`;
}

export function getEditUrl(doc: DocEntry): string | undefined {
  const base = siteConfig.engine.editDocsBaseUrl?.replace(/\/+$/, '');
  return base ? `${base}/${docSourcePath(doc)}` : undefined;
}

/** Frontmatter dates are UTC midnights: formatting in local time can shift them a day back. */
export function formatDate(date: Date, locale = defaultLocale): string {
  return date.toLocaleDateString(locale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export function getManualConfig(manualId?: string, locale = defaultLocale): ManualProjectConfig | undefined {
  const { manuals } = getSiteConfig(locale);
  return manuals.find((m) => m.id === manualId) ?? manuals[0];
}

/** Every page in one language. A page that has no translation comes in the default one. */
export async function getPublishedDocs(manualId?: string, locale = defaultLocale): Promise<DocEntry[]> {
  const entries = await getCollection('docs', (doc) => {
    if (doc.data.draft) return false;
    return manualId ? getDocManualId(doc) === manualId : true;
  });

  const pages = new Map(
    entries.filter((doc) => getDocLocale(doc.id) === defaultLocale).map((doc) => [doc.id, doc])
  );
  for (const doc of locale === defaultLocale ? [] : entries) {
    const key = getDocKey(doc.id);
    if (getDocLocale(doc.id) === locale && pages.has(key)) pages.set(key, doc);
  }

  return [...pages.values()].sort((a, b) => {
    const orderDiff = a.data.order - b.data.order;
    if (orderDiff !== 0) return orderDiff;
    return a.data.title.localeCompare(b.data.title);
  });
}

/** Every release in one language, from `changelog/` and its translations in `changelog/<locale>/`. */
export async function getPublishedReleases(locale = defaultLocale): Promise<CollectionEntry<'changelog'>[]> {
  const entries = await getCollection('changelog');
  const releases = new Map(
    entries.filter(({ id }) => getDocLocale(id) === defaultLocale).map((entry) => [entry.id, entry])
  );
  for (const entry of locale === defaultLocale ? [] : entries) {
    const key = getDocKey(entry.id);
    if (getDocLocale(entry.id) === locale && releases.has(key)) releases.set(key, entry);
  }
  return [...releases.values()];
}

function formatSectionLabel(sectionId: string): string {
  return sectionId
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

export async function getDocsNavigation(manualId?: string, locale = defaultLocale): Promise<{
  groups: SidebarGroup[];
  flat: SidebarItem[];
}> {
  const docs = await getPublishedDocs(manualId, locale);
  const configuredSections = new Map(
    getSiteConfig(locale).sidebarSections.map((section) => [section.id, section])
  );

  const grouped = new Map<string, SidebarGroup>();

  for (const doc of docs) {
    const sectionId = doc.data.section;
    const configured = configuredSections.get(sectionId);
    let group = grouped.get(sectionId);

    if (!group) {
      group = {
        id: sectionId,
        label: doc.data.sectionLabel || configured?.label || formatSectionLabel(sectionId),
        order: configured?.order ?? 999,
        items: [],
      };
      grouped.set(sectionId, group);
    }

    group.items.push({
      id: getDocKey(doc.id),
      slug: docHref(doc.id),
      title: doc.data.title,
      badge: doc.data.badge,
      order: doc.data.order,
      manual: getDocManualId(doc),
      description: doc.data.description,
    });
  }

  const groups = Array.from(grouped.values())
    .sort((a, b) => a.order - b.order || a.label.localeCompare(b.label))
    .map((group) => ({
      ...group,
      items: group.items.sort(
        (a, b) => a.order - b.order || a.title.localeCompare(b.title)
      ),
    }));

  const flat = groups.flatMap((group) => group.items);
  return { groups, flat };
}

/** Page that opens a manual: the configured one, or the first in its sidebar. */
export async function getManualHref(manual: ManualProjectConfig): Promise<string> {
  if (manual.entryHref) return manual.entryHref;
  return (await getDocsNavigation(manual.id)).flat[0]?.slug ?? '/docs';
}

/** Languages in which a page was really written, the default one included. */
export async function getDocLocales(docId: string): Promise<string[]> {
  const key = getDocKey(docId);
  const translations = await getCollection('docs', (doc) => !doc.data.draft && getDocKey(doc.id) === key);
  const written = new Set(translations.map((doc) => getDocLocale(doc.id)));
  return locales.filter((locale) => written.has(locale));
}

/** Number of published pages per manual id. */
export async function getDocCounts(): Promise<Record<string, number>> {
  const counts: Record<string, number> = {};
  for (const doc of await getPublishedDocs()) {
    const id = getDocManualId(doc);
    counts[id] = (counts[id] ?? 0) + 1;
  }
  return counts;
}

export async function getPrevNextDocs(
  currentId: string,
  manualId?: string,
  locale = defaultLocale
): Promise<{
  prev: SidebarItem | null;
  next: SidebarItem | null;
}> {
  const { flat } = await getDocsNavigation(manualId, locale);
  const index = flat.findIndex((item) => item.id === getDocKey(currentId));
  if (index === -1) return { prev: null, next: null };

  return {
    prev: index > 0 ? flat[index - 1] : null,
    next: index < flat.length - 1 ? flat[index + 1] : null,
  };
}
