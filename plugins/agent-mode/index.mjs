// Agent mode: after the build, each page also exists as Markdown at its address plus `.md`, and llms.txt lists them.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { toAgentMarkdown, toLlmsTxt } from './markdown.mjs'
import { markdownPathOf, servedPathOf } from './paths.mjs'

const DOCS = 'docusaurus-plugin-content-docs'

const idsOf = (item) =>
  item.type === 'category' ? [...(item.link?.type === 'doc' ? [item.link.id] : []), ...item.items.flatMap(idsOf)] : [item.id]

export default function agentMode({ siteDir }) {
  let version
  return {
    name: 'agent-mode',
    async allContentLoaded({ allContent }) {
      version = allContent[DOCS].default.loadedVersions[0]
    },
    async postBuild({ outDir, siteConfig: { url: siteUrl, baseUrl, title, tagline } }) {
      const sourceOf = (doc) => doc.source.replace('@site/', '')
      const permalinkOf = (doc) => servedPathOf(doc.permalink, baseUrl)
      const permalinks = new Map(version.docs.map((doc) => [sourceOf(doc), permalinkOf(doc)]))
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
        const markdown = toAgentMarkdown(text, { source: sourceOf(doc), siteUrl, baseUrl, permalinks })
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
      await write(`${baseUrl}llms.txt`, toLlmsTxt({ title, summary: tagline, fullUrl: `${siteUrl}${baseUrl}llms-full.txt`, home, sections }))
      await write(`${baseUrl}llms-full.txt`, full.join('\n---\n\n'))
    },
  }
}
