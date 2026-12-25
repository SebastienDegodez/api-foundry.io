import assert from 'node:assert/strict'
import { test } from 'node:test'
import { toAgentMarkdown, toLlmsTxt } from '../plugins/agent-mode/markdown.mjs'
import { markdownPathOf, servedPathOf } from '../plugins/agent-mode/paths.mjs'

const page = {
  source: 'docs/tutorials/first.md',
  path: 'tutorials/first.md',
  locale: 'en',
  siteUrl: 'https://example.test',
  baseUrl: '/docs/',
  permalinks: new Map([['references/cli.md', '/docs/references/cli']]),
}
const read = (body) => toAgentMarkdown(`---\ntitle: "First"\n---\n\n# First\n\n${body}\n`, page)

test('an agent finds a page at its address plus .md', () => {
  assert.equal(markdownPathOf(servedPathOf('/docs/tutorials/first', '/docs/')), '/docs/tutorials/first.md')
  assert.equal(markdownPathOf(servedPathOf('/docs/tutorials/', '/docs/')), '/docs/tutorials.md')
  assert.equal(markdownPathOf(servedPathOf('/docs/', '/docs/')), '/docs/index.md')
})

test('a page starts with its title and says where the others are', () => {
  assert.match(read('Hello.'), /^# First\n\n> All the pages of this documentation: https:\/\/example\.test\/docs\/llms\.txt\n\nHello\.\n$/)
})

test('a link leads to the Markdown of the other page, even when its text is code', () => {
  assert.match(read('See [`cli`](../references/cli.md#exit-codes).'), /\[`cli`\]\(https:\/\/example\.test\/docs\/references\/cli\.md#exit-codes\)/)
})

test('an image and an outside link stay reachable', () => {
  assert.match(read('![A](../../static/img/a.png)'), /!\[A\]\(https:\/\/example\.test\/docs\/img\/a\.png\)/)
  assert.match(read('[Microcks](https://microcks.io)'), /\[Microcks\]\(https:\/\/microcks\.io\)/)
})

test('a code block is left alone', () => {
  assert.match(read('```text\n[x](y.md)\n```'), /```text\n\[x\]\(y\.md\)\n```/)
})

test('a link that leads to no page stops the build', () => {
  assert.throws(() => read('[Lost](lost.md)'), /docs\/tutorials\/first\.md: the link lost\.md leads to no page/)
})

test('llms.txt lists the pages by section', () => {
  const entry = (name) => ({ title: name, description: `About ${name}`, url: `https://example.test/${name}.md` })
  const text = toLlmsTxt({ title: 'Docs', summary: 'All of it', locale: 'en', languages: [{ name: 'Français', url: 'https://example.test/fr/llms.txt' }], fullUrl: 'https://example.test/llms-full.txt', home: entry('home'), sections: [{ title: 'Tutorials', pages: [entry('first')] }] })
  assert.match(text, /^# Docs\n\n> All of it\n/)
  assert.match(text, /- \[home\]\(https:\/\/example\.test\/home\.md\): About home\n\n## Tutorials\n\n- \[first\]\(https:\/\/example\.test\/first\.md\): About first\n\n## Other languages\n\n- \[Français\]\(https:\/\/example\.test\/fr\/llms\.txt\)\n$/)
})

test('a translated page keeps its links and its images', () => {
  const french = {
    ...page,
    source: 'i18n/fr/docusaurus-plugin-content-docs/current/tutorials/first.md',
    locale: 'fr',
    baseUrl: '/docs/fr/',
    permalinks: new Map([['references/cli.md', '/docs/fr/references/cli']]),
  }
  const text = toAgentMarkdown('# Un\n\n[CLI](../references/cli.md) ![A](../../../../../static/img/a.png)\n', french)
  assert.match(text, /^# Un\n\n> Toutes les pages/)
  assert.match(text, /\(https:\/\/example\.test\/docs\/fr\/references\/cli\.md\)/)
  assert.match(text, /\(https:\/\/example\.test\/docs\/fr\/img\/a\.png\)/)
})
