/**
 * YOUR SITE STARTS HERE
 * ---------------------
 * Used in `cleared` mode. The example site has its own copy in `examples/site.config.ts`,
 * which shows every option filled in. All options are described in `types.ts`.
 *
 * One entry in `manuals` gives a focused manual for one plugin. Two or more turn on the
 * hub at `/hub`, the manual switcher and one accent color per manual.
 */
import type { SiteConfig } from './types';

export const siteConfig: SiteConfig = {
  site: {
    name: 'Layoff Studios',
    mark: 'LS',
    hubLabel: 'All manuals',
    tagline: 'Manuals and examples for our Unreal Engine tools.',
    description: 'Manuals of the Unreal Engine tools made by Layoff Studios, with nodes, examples, Blueprint and C++.',
    lang: 'en',
    locales: [
      {
        code: 'pt-BR',
        translation: {
          site: {
            hubLabel: 'Todos os manuais',
            tagline: 'Manuais e exemplos das nossas ferramentas para Unreal Engine.',
            description:
              'Manuais das ferramentas para Unreal Engine da Layoff Studios, com nodes, exemplos, Blueprint e C++.',
          },
          manuals: {
            'narrative-graph': {
              tagline: 'Um graph feito para narrativa. O jogo sempre sabe, o jogador só quando você quer.',
            },
            'narrative-demo': {
              tagline: 'Oito histórias feitas com o Narrative Graph, explicadas node por node. O projeto ainda não está disponível para baixar.',
              category: 'Exemplos',
            },
          },
          nav: {
            '/': { label: 'Início' },
            '/hub': { label: 'Todos os manuais', shortLabel: 'Manuais' },
            '/docs': { label: 'Documentação', shortLabel: 'Docs' },
            '/changelog': { label: 'Novidades', shortLabel: 'Novidades' },
          },
          sections: {
            'getting-started': 'Primeiros passos',
            features: 'Recursos',
            guides: 'Guias',
            examples: 'Exemplos',
            reference: 'Referência',
            help: 'Ajuda',
          },
          footer: {
            links: { '/docs': 'Todas as páginas', '/changelog': 'Novidades' },
          },
        },
      },
    ],
  },

  engine: {
    name: 'Unreal Engine',
    versions: ['UE 5.8', 'UE 5.9'],
    // Only what was tested. The plugin also allows Mac and Linux: see the page about the installation.
    platforms: ['Windows'],
    // repositoryUrl: 'https://github.com/<owner>/<repo>',
    // editDocsBaseUrl: 'https://github.com/<owner>/<repo>/edit/main/src/content/docs',
  },

  theme: {
    defaultMode: 'dark',
    allowToggle: true,
    accent: 'amber',
  },

  motion: {
    level: 'full',
    allowToggle: true,
    scrollWeight: true,
    reveal: true,
    tilt: true,
    float: false,
    pageTransitions: true,
  },

  features: {
    smoothScroll: true,
    particles: true,
    search: true,
    toc: true,
    prevNext: true,
    copyCode: true,
    scrollProgress: true,
    keyboardNav: true,
    devConsole: false,
  },

  manuals: [
    {
      id: 'narrative-graph',
      name: 'Narrative Graph',
      tagline: 'A graph made for narrative. The game always knows, the player only when you want.',
      category: 'Plugin',
      version: '1.0.0',
      status: 'stable',
      engineVersions: ['UE 5.8', 'UE 5.9'],
      entryHref: '/docs/narrative-graph/overview',
      accent: 'amber',
    },
    {
      id: 'narrative-demo',
      name: 'Narrative Demo',
      tagline: 'Eight stories made with Narrative Graph, explained node by node. The project is not available to download yet.',
      category: 'Examples',
      version: '0.1',
      status: 'preview',
      engineVersions: ['UE 5.8'],
      entryHref: '/docs/narrative-demo/overview',
      accent: 'cobalt',
    },
  ],

  nav: [
    { label: 'Home', href: '/', icon: 'home', shortcut: 'g' },
    { label: 'All manuals', shortLabel: 'Hub', href: '/hub', icon: 'grid', shortcut: 'h', requires: 'hub' },
    { label: 'Documentation', shortLabel: 'Docs', href: '/docs', icon: 'book', shortcut: 'd' },
    { label: 'Changelog', shortLabel: 'Log', href: '/changelog', icon: 'clock', shortcut: 'c' },
    { label: 'Dev Console', shortLabel: 'Dev', href: '/dev', icon: 'code', shortcut: 'e', requires: 'devConsole' },
  ],

  // `section` in the frontmatter of a page picks one of these. Empty sections stay hidden.
  sidebarSections: [
    { id: 'getting-started', label: 'Getting Started', order: 1 },
    { id: 'features', label: 'Features', order: 2 },
    { id: 'examples', label: 'Examples', order: 3 },
    { id: 'guides', label: 'Guides', order: 4 },
    { id: 'reference', label: 'Reference', order: 5 },
    { id: 'help', label: 'Help', order: 6 },
  ],

  socials: [{ label: 'Discord', href: 'https://discord.gg/uwDHqK89ew' }],

  footer: {
    note: 'Layoff Studios',
    links: [
      { label: 'All pages', href: '/docs' },
      { label: 'Changelog', href: '/changelog' },
    ],
  },
};
