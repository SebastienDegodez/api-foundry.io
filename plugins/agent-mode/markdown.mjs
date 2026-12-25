// Pure functions: what an AI agent reads instead of the HTML pages.
import { posix } from 'node:path'
import { markdownPathOf } from './paths.mjs'

const LINK = /(!?\[[^\]]*\]\()([^)\s#]+)(#[^)\s]*)?(\))/g

const TEXTS = {
  en: {
    allPages: 'All the pages of this documentation',
    howToRead: (fullUrl) => `Every page is Markdown: add \`.md\` to its address. The whole documentation in one file: ${fullUrl}`,
    otherLanguages: 'Other languages',
  },
  fr: {
    allPages: 'Toutes les pages de cette documentation',
    howToRead: (fullUrl) => `Chaque page existe en Markdown : ajoutez \`.md\` à son adresse. Toute la documentation en un fichier : ${fullUrl}`,
    otherLanguages: 'Autres langues',
  },
}

// A link between two pages becomes the address of the other page's Markdown, an image its public address.
const absolute = (target, page) => {
  if (/^[a-z][a-z0-9+.-]*:/i.test(target)) return target
  const file = posix.join(posix.dirname(page.source), target)
  if (file.startsWith('static/')) return `${page.siteUrl}${page.baseUrl}${file.slice('static/'.length)}`
  const permalink = page.permalinks.get(posix.join(posix.dirname(page.path), target))
  if (!permalink) throw new Error(`${page.source}: the link ${target} leads to no page`)
  return `${page.siteUrl}${markdownPathOf(permalink)}`
}

/**
 * The Markdown of a page, with absolute links, and where to find the rest.
 * @param {string} text the source of the page
 * @param {{ source: string, path: string, locale: string, siteUrl: string, baseUrl: string, permalinks: Map<string, string> }} page
 *   source is the file relative to the site; path is the same in every language, such as tutorials/index.md;
 *   permalinks goes from a path to its page
 */
export const toAgentMarkdown = (text, page) => {
  const body = text.replace(/^---\n[\s\S]*?\n---\n+/, '')
  // The code blocks (odd parts) stay as they are.
  const linked = body
    .split(/(^```[\s\S]*?^```$)/m)
    .map((block, i) =>
      i % 2 ? block : block.replace(LINK, (_, open, target, anchor = '', close) => `${open}${absolute(target, page)}${anchor}${close}`),
    )
    .join('')
  const [title, ...rest] = linked.split('\n')
  return [title, '', `> ${TEXTS[page.locale].allPages}: ${page.siteUrl}${page.baseUrl}llms.txt`, ...rest].join('\n').trimEnd() + '\n'
}

const line = (page) => `- [${page.title}](${page.url}): ${page.description}`

/** The index of the documentation (https://llmstxt.org): one line per page, one section per folder, in reading order. */
export const toLlmsTxt = ({ title, summary, locale, fullUrl, home, sections, languages }) =>
  [
    `# ${title}`,
    '',
    `> ${summary}`,
    '',
    TEXTS[locale].howToRead(fullUrl),
    '',
    line(home),
    ...sections.flatMap((section) => ['', `## ${section.title}`, '', ...section.pages.map(line)]),
    '',
    `## ${TEXTS[locale].otherLanguages}`,
    '',
    ...languages.map(({ name, url }) => `- [${name}](${url})`),
    '',
  ].join('\n')
