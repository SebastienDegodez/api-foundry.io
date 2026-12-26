import { themes } from 'prism-react-renderer'
import cards from './plugins/cards/index.mjs'

// The address of the site: GitHub Pages by default. Set both when the site moves to its own domain.
const url = process.env.SITE_URL || 'https://sebastiendegodez.github.io'
const baseUrl = process.env.SITE_BASE_URL || '/api-foundry.io/'
const product = 'https://github.com/SebastienDegodez/api-foundry'
const site = 'https://github.com/SebastienDegodez/api-foundry.io'

// Docusaurus loads this file once per language.
const locale = process.env.DOCUSAURUS_CURRENT_LOCALE || 'en'
const summary = {
  en: 'The example datasets of your APIs, ready for Microcks, from the contracts, scenarios and traffic you already have.',
  fr: "Les jeux d'exemples de vos API, prêts pour Microcks, à partir des contrats, scénarios et trafic que vous avez déjà.",
}

/** @type {import('@docusaurus/types').Config} */
export default {
  title: 'API Foundry',
  tagline: summary[locale],
  favicon: 'img/favicon.svg',
  url,
  baseUrl,
  trailingSlash: false, // a page is /tutorials/quickstart, its Markdown /tutorials/quickstart.md
  organizationName: 'SebastienDegodez',
  projectName: 'api-foundry.io',
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  onDuplicateRoutes: 'throw',
  future: { v4: true, faster: true },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'fr'],
    localeConfigs: { en: { label: 'English' }, fr: { label: 'Français' } },
  },
  markdown: {
    format: 'detect', // .md is CommonMark, .mdx is MDX
    mermaid: true,
    hooks: { onBrokenMarkdownLinks: 'throw', onBrokenMarkdownImages: 'throw' },
  },
  headTags: [{ tagName: 'link', attributes: { rel: 'llmstxt', type: 'text/plain', href: `${baseUrl}${locale === 'en' ? '' : `${locale}/`}llms.txt` } }],
  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        blog: false,
        docs: { routeBasePath: '/', sidebarPath: './sidebars.mjs', editUrl: `${site}/edit/main/`, editLocalizedFiles: true, remarkPlugins: [cards] },
        theme: { customCss: './src/css/custom.css' },
      }),
    ],
  ],
  themes: [
    '@docusaurus/theme-mermaid',
    ['@easyops-cn/docusaurus-search-local', { hashed: true, language: ['en', 'fr'], docsRouteBasePath: '/', indexBlog: false, highlightSearchTermsOnTargetPage: true, explicitSearchResultPath: true }],
  ],
  plugins: [['./plugins/agent-mode/index.mjs', { summary }], 'docusaurus-plugin-image-zoom'],
  themeConfig: {
    colorMode: { defaultMode: 'light', respectPrefersColorScheme: true },
    zoom: { selector: '.markdown img', background: { light: 'rgba(255,255,255,0.94)', dark: 'rgba(16,20,24,0.94)' } },
    navbar: {
      logo: { alt: 'API Foundry', src: 'img/lockup-light.svg', srcDark: 'img/lockup-dark.svg' },
      items: [
        { to: '/tutorials/quickstart', label: 'Quickstart', position: 'left' },
        { type: 'localeDropdown', position: 'right' },
        { href: product, label: 'GitHub', position: 'right' },
      ],
    },
    prism: { theme: themes.github, darkTheme: themes.dracula, additionalLanguages: ['bash', 'yaml', 'gherkin', 'csv'] },
  },
}
