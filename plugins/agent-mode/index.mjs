// Agent mode: after the build, each page also exists as Markdown at its address plus `.md`, and llms.txt lists them.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join, posix } from 'node:path'
import { toAgentMarkdown, toLlmsTxt } from './markdown.mjs'
import { markdownPathOf, servedPathOf } from './paths.mjs'

const DOCS = 'docusaurus-plugin-content-docs'

const idsOf = (item) =>
  item.type === 'category' ? [...(item.link?.type === 'doc' ? [item.link.id] : []), ...item.items.flatMap(idsOf)] : [item.id]

export default function agentMode({ siteDir, i18n }, { summary }) {
  let version
  return {
    name: 'agent-mode',
    async allContentLoaded({ allContent }) {
      version = allContent[DOCS].default.loadedVersions[0]
    },
    async postBuild({ outDir, baseUrl, siteConfig: { url: siteUrl, title } }) {
      const locale = i18n.currentLocale
      const rootUrl = locale === i18n.defaultLocale ? baseUrl : baseUrl.replace(new RegExp(`${locale}/$`), '')
      const sourceOf = (doc) => doc.source.replace('@site/', '')
      const pathOf = (doc) => posix.join(doc.sourceDirName, posix.basename(doc.source))
      const permalinkOf = (doc) => servedPathOf(doc.permalink, baseUrl)
      const permalinks = new Map(version.docs.map((doc) => [pathOf(doc), permalinkOf(doc)]))
      const docs = new Map(version.docs.map((doc) => [doc.id, doc]))
      const write = async (path, text) => {
        const file = join(outDir, path.slice(baseUrl.length))
        await mkdir(dirname(file), { recursive: true })
        await writeFile(file, text)
      }
      const full = []
      const publish = async (id) => {
        const doc = docs.get(id)
        const path = markdownPathOf(permalinkOf(doc))
        const text = await readFile(join(siteDir, sourceOf(doc)), 'utf8')
        const markdown = toAgentMarkdown(text, { source: sourceOf(doc), path: pathOf(doc), locale, siteUrl, baseUrl, permalinks })
        await write(path, markdown)
        full.push(markdown)
        return { title: doc.title, description: doc.description, url: `${siteUrl}${path}` }
      }
      const publishAll = async (ids) => {
        const pages = []
        for (const id of ids) pages.push(await publish(id))
        return pages
      }

      const items = Object.values(version.sidebars).flat()
      const [home] = await publishAll(items.filter((item) => item.type === 'doc').map((item) => item.id))
      const sections = []
      for (const item of items.filter((item) => item.type === 'category')) {
        sections.push({ title: item.label, pages: await publishAll(idsOf(item)) })
      }
      const languages = i18n.locales
        .filter((other) => other !== locale)
        .map((other) => ({
          name: i18n.localeConfigs[other].label,
          url: `${siteUrl}${rootUrl}${other === i18n.defaultLocale ? '' : `${other}/`}llms.txt`,
        }))
      const fullUrl = `${siteUrl}${baseUrl}llms-full.txt`
      await write(`${baseUrl}llms.txt`, toLlmsTxt({ title, summary: summary[locale], locale, fullUrl, home, sections, languages }))
      await write(`${baseUrl}llms-full.txt`, full.join('\n---\n\n'))
    },
  }
}
