// Pure functions: what an AI agent reads instead of the HTML pages.
import { posix } from 'node:path'
import { markdownPathOf } from './paths.mjs'

const LINK = /(!?\[[^\]]*\]\()([^)\s#]+)(#[^)\s]*)?(\))/g

// A link between two pages becomes the address of the other page's Markdown, an image its public address.
const absolute = (target, page) => {
  if (/^[a-z][a-z0-9+.-]*:/i.test(target)) return target
  const path = posix.join(posix.dirname(page.source), target)
  if (path.startsWith('static/')) return `${page.siteUrl}${page.baseUrl}${path.slice('static/'.length)}`
  const permalink = page.permalinks.get(path)
  if (!permalink) throw new Error(`${page.source}: the link ${target} leads to no page`)
  return `${page.siteUrl}${markdownPathOf(permalink)}`
}

/**
 * The Markdown of a page, with absolute links, and where to find the rest.
 * @param {string} text the source of the page
 * @param {{ source: string, siteUrl: string, baseUrl: string, permalinks: Map<string, string> }} page
 *   source is relative to the site, such as docs/index.md; permalinks goes from a source to its page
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
  return [title, '', `> All the pages of this documentation: ${page.siteUrl}${page.baseUrl}llms.txt`, ...rest].join('\n').trimEnd() + '\n'
}

const line = (page) => `- [${page.title}](${page.url}): ${page.description}`

/** The index of the documentation (https://llmstxt.org): one line per page, one section per folder, in reading order. */
export const toLlmsTxt = ({ title, summary, fullUrl, home, sections }) =>
  [
    `# ${title}`,
    '',
    `> ${summary}`,
    '',
    `Every page is Markdown: add \`.md\` to its address. The whole documentation in one file: ${fullUrl}`,
    '',
    line(home),
    ...sections.flatMap((section) => ['', `## ${section.title}`, '', ...section.pages.map(line)]),
    '',
  ].join('\n')
