/**
 * Finds what makes a manual look unfinished: leftovers of the page templates, missing
 * files, broken links, images without description, blocks that would not work.
 *
 *   npm run docs:check            your site (src/)
 *   npm run docs:check -- example the example site
 *   npm run docs:captures         also list the files that each <MediaSlot> waits for
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const example = process.argv.includes('example');
const listCaptures = process.argv.includes('--captures');
const contentDir = join(root, example ? 'examples/content' : 'src/content');
const configFile = join(root, example ? 'examples/site.config.ts' : 'src/config/site.config.ts');

const errors = [];
const warnings = [];
const where = (file, line) => `${relative(root, file).split(sep).join('/')}${line ? `:${line}` : ''}`;
const lineOf = (text, index) => text.slice(0, index).split('\n').length;

function walk(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? walk(join(dir, entry.name)) : /\.mdx?$/.test(entry.name) ? [join(dir, entry.name)] : []
  );
}

/* ---- Configuration ------------------------------------------------------ */

const { siteConfig } = await import(pathToFileURL(configFile).href);
const configText = readFileSync(configFile, 'utf8');
const LEFTOVER = /TODO\b|\bGUIDE:|Lorem ipsum/g;

for (const match of configText.matchAll(LEFTOVER)) {
  errors.push(`${where(configFile, lineOf(configText, match.index))}  placeholder text "${match[0]}"`);
}
if (!example && /'Your Plugin'/.test(configText)) {
  errors.push(`${where(configFile)}  the plugin is still called "Your Plugin"`);
}
if (siteConfig.manuals.length === 0) errors.push(`${where(configFile)}  manuals[] needs at least one entry`);

const manualIds = new Set(siteConfig.manuals.map((manual) => manual.id));
const sectionIds = new Set(siteConfig.sidebarSections.map((section) => section.id));

/* ---- Pages -------------------------------------------------------------- */

const docsDir = join(contentDir, 'docs');
const docs = walk(docsDir);
const localeSlugs = (siteConfig.site.locales ?? []).map(({ code }) => code.toLowerCase());
const pathOf = (file) => relative(docsDir, file).split(sep).join('/');
const localeOf = (file) => localeSlugs.find((slug) => pathOf(file).startsWith(`${slug}/`));
/** Path of a page without its language: the same for every translation */
const keyOf = (file) => pathOf(file).slice(localeOf(file) ? localeOf(file).length + 1 : 0);
const slugOf = (file) => `/docs/${keyOf(file).replace(/\.mdx?$/, '').replace(/\/index$/, '')}`.toLowerCase();
const pages = ['/', '/docs', '/hub', '/changelog', ...docs.filter((file) => !localeOf(file)).map(slugOf)];
const routes = new Set([...pages, ...localeSlugs.flatMap((slug) => pages.map((page) => `/${slug}${page}`.replace(/\/$/, '')))]);
if (siteConfig.features.devConsole) routes.add('/dev');

/** React blocks do nothing without a `client:` directive; Astro blocks must not have one. */
const ISLANDS = new Set();
for (const folder of ['docs', 'media', 'motion', 'fx']) {
  for (const name of readdirSync(join(root, 'src/components', folder))) {
    if (/^[A-Z].*\.tsx$/.test(name) && name !== 'Lightbox.tsx') ISLANDS.add(name.replace('.tsx', ''));
  }
}
const STATIC_OK = new Set(['Accordion']); // native <details>: works without hydration

const order = new Map();
/** Files that a <MediaSlot> waits for, with the pages that show them */
const captures = new Map();
/** What a translation has to repeat from the original, or the sidebar changes with the language */
const SHARED_FIELDS = ['manual', 'section', 'order'];
const readField = (text, name) => text.match(new RegExp(`^${name}:\\s*(.+)$`, 'm'))?.[1].trim();

for (const file of [...docs, ...walk(join(contentDir, 'changelog'))]) {
  const text = readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  const front = text.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
  const field = (name) => front.match(new RegExp(`^${name}:\\s*(.+)$`, 'm'))?.[1].trim().replace(/^(['"])(.*)\1$/, '$2');
  // Code is shown, not used: blank it out but keep the line numbers
  const blank = (part) => part.replace(/[^\n]/g, ' ');
  const prose = text.replace(/^( *)(`{3,}|~{3,})[\s\S]*?^ *\2/gm, blank).replace(/`[^`\n]*`/g, blank);
  const isDoc = file.startsWith(docsDir);
  const report = (list, index, message) => list.push(`${where(file, lineOf(prose, index))}  ${message}`);

  for (const match of prose.matchAll(LEFTOVER)) report(errors, match.index, `placeholder text "${match[0]}"`);

  if (isDoc) {
    for (const name of ['title', 'description']) if (!field(name)) report(errors, 0, `frontmatter needs "${name}"`);
    const description = field('description') ?? '';
    if (description.length > 220) report(warnings, 0, `description has ${description.length} characters; aim for 60 to 160`);
    const manual = field('manual');
    if (manual && !manualIds.has(manual)) report(errors, 0, `unknown manual "${manual}"`);
    const section = field('section') ?? 'getting-started';
    if (!sectionIds.has(section) && !field('sectionLabel')) report(errors, 0, `section "${section}" is not in sidebarSections`);
    const locale = localeOf(file);
    const original = locale && join(docsDir, keyOf(file));
    if (original && !existsSync(original)) {
      report(errors, 0, `translation of a page that does not exist: ${keyOf(file)}`);
    } else if (original) {
      const source = readFileSync(original, 'utf8');
      const changed = SHARED_FIELDS.filter((name) => readField(source, name) !== readField(front, name));
      if (changed.length > 0) report(errors, 0, `${changed.join(', ')} should be the same as in ${where(original)}`);
    }
    const place = `${locale ?? ''}/${manual ?? siteConfig.manuals[0]?.id}/${section}/${field('order') ?? 100}`;
    if (order.has(place)) report(warnings, 0, `same section and order as ${where(order.get(place))}`);
    order.set(place, file);
    if (/^# /m.test(prose.replace(/^---[\s\S]*?\n---/, blank))) {
      report(errors, 0, 'starts a second page title with "# "; begin with "## "');
    }
  }

  if (!example) {
    for (const match of prose.matchAll(/["'(]\/examples\//g)) report(errors, match.index, 'uses a file of the example site');
  }

  for (const match of prose.matchAll(/!\[\s*\]\(/g)) report(errors, match.index, 'image without a description');

  for (const [, src] of prose.matchAll(/<MediaSlot\b[^>]*?\bsrc="([^"]+)"/g)) {
    if (!existsSync(join(root, 'public', src))) captures.set(src, [...(captures.get(src) ?? []), where(file)]);
  }
  const linked = prose.replace(/<MediaSlot\b[^>]*>/g, blank);

  const local = [
    ...linked.matchAll(/\]\((\/[^)\s#?]*)/g),
    ...linked.matchAll(/\b(?:src|beforeSrc|afterSrc|poster|href)(?:=|:\s*)["'](\/[^"'#?]*)/g),
  ];
  for (const match of local) {
    const path = match[1].replace(/\/+$/, '') || '/';
    if (/\.[a-z0-9]{2,5}$/i.test(path)) {
      if (!existsSync(join(root, 'public', path))) report(errors, match.index, `missing file public${path}`);
    } else if (!routes.has(path.toLowerCase())) {
      report(errors, match.index, `link to a page that does not exist: ${path}`);
    }
  }

  for (const match of prose.matchAll(/<([A-Z]\w*)\b((?:[^>{]|\{(?:[^{}]|\{(?:[^{}]|\{[^{}]*\})*\})*\})*)>/g)) {
    const [, name, props] = match;
    const hydrated = /\bclient:\w+/.test(props);
    if (ISLANDS.has(name) && !hydrated && !STATIC_OK.has(name)) {
      report(errors, match.index, `<${name}> needs client:visible to work`);
    }
    if (!ISLANDS.has(name) && hydrated) report(errors, match.index, `<${name}> is static; remove its client: directive`);
    if (/^(?:ScreenshotFrame|ImageHotspots)$/.test(name) && !/\balt=/.test(props)) {
      report(errors, match.index, `<${name}> needs an alt text`);
    }
  }
}

if (docs.length === 0) warnings.push(`${where(docsDir)}  no pages yet`);

for (const slug of localeSlugs) {
  const translated = new Set(docs.filter((file) => localeOf(file) === slug).map(keyOf));
  const missing = docs.filter((file) => !localeOf(file) && !translated.has(keyOf(file)));
  if (missing.length > 0) warnings.push(`${slug}  ${missing.length} page(s) without a translation: ${missing.map(keyOf).join(', ')}`);
}
if (captures.size > 0) {
  warnings.push(`public/  ${captures.size} capture(s) missing${listCaptures ? '' : '; list them with npm run docs:captures'}`);
  if (listCaptures) for (const [src, files] of captures) warnings.push(`  public${src}  shown in ${files.join(', ')}`);
}

/* ---- Plan --------------------------------------------------------------- */

const plan = join(root, 'DOCS_PLAN.md');
if (!example && existsSync(plan)) {
  const text = readFileSync(plan, 'utf8');
  const open = (text.match(/^\s*- \[ \] /gm) ?? []).length;
  if (open > 0) warnings.push(`DOCS_PLAN.md  ${open} unchecked item${open === 1 ? '' : 's'}`);
}

for (const line of warnings) console.log(`warning  ${line}`);
for (const line of errors) console.log(`error    ${line}`);
console.log(`\n${docs.length} page(s) checked: ${errors.length} error(s), ${warnings.length} warning(s).`);
process.exit(errors.length > 0 ? 1 : 0);
