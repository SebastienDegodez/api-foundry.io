import { themes } from 'prism-react-renderer'

// The address of the site: GitHub Pages by default. Set both when the site moves to its own domain.
const url = process.env.SITE_URL || 'https://sebastiendegodez.github.io'
const baseUrl = process.env.SITE_BASE_URL || '/api-foundry.io/'
const product = 'https://github.com/SebastienDegodez/api-foundry'
const site = 'https://github.com/SebastienDegodez/api-foundry.io'

/** @type {import('@docusaurus/types').Config} */
export default {
  title: 'API Foundry',
  tagline: 'The example datasets of your APIs, ready for Microcks, from the contracts, scenarios and traffic you already have.',
  favicon: 'img/favicon.svg',
  url,
  baseUrl,
  trailingSlash: false, // a page is /tutorials/getting-started, its Markdown /tutorials/getting-started.md
  organizationName: 'SebastienDegodez',
  projectName: 'api-foundry.io',
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  onDuplicateRoutes: 'throw',
  future: { v4: true, faster: true },
  i18n: { defaultLocale: 'en', locales: ['en'] },
  markdown: {
    format: 'detect', // .md is CommonMark, .mdx is MDX
    mermaid: true,
    hooks: { onBrokenMarkdownLinks: 'throw', onBrokenMarkdownImages: 'throw' },
  },
  headTags: [{ tagName: 'link', attributes: { rel: 'llmstxt', type: 'text/plain', href: `${baseUrl}llms.txt` } }],
  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        blog: false,
        docs: { routeBasePath: '/', sidebarPath: './sidebars.mjs', editUrl: `${site}/edit/main/` },
        theme: { customCss: './src/css/custom.css' },
      }),
    ],
  ],
  themes: [
    '@docusaurus/theme-mermaid',
    ['@easyops-cn/docusaurus-search-local', { hashed: true, docsRouteBasePath: '/', indexBlog: false, highlightSearchTermsOnTargetPage: true, explicitSearchResultPath: true }],
  ],
  plugins: ['./plugins/agent-mode/index.mjs', 'docusaurus-plugin-image-zoom'],
  themeConfig: {
    colorMode: { defaultMode: 'light', respectPrefersColorScheme: true },
    zoom: { selector: '.markdown img', background: { light: 'rgba(255,255,255,0.94)', dark: 'rgba(16,20,24,0.94)' } },
    navbar: {
      logo: { alt: 'API Foundry', src: 'img/lockup-light.svg', srcDark: 'img/lockup-dark.svg' },
      items: [
        { to: '/tutorials/getting-started', label: 'Getting started', position: 'left' },
        { href: product, label: 'GitHub', position: 'right' },
      ],
    },
    prism: { theme: themes.github, darkTheme: themes.dracula, additionalLanguages: ['bash', 'yaml', 'gherkin', 'csv'] },
  },
}
