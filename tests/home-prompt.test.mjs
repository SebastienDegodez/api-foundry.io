import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import config from '../docusaurus.config.mjs'

const prompts = [
  ['docs/index.md', 'llms.txt'],
  ['i18n/fr/docusaurus-plugin-content-docs/current/index.md', 'fr/llms.txt'],
]

for (const [page, index] of prompts) {
  test(`the prompt of ${page} sends the agent to the index of the site`, async () => {
    const text = await readFile(new URL(`../${page}`, import.meta.url), 'utf8')
    const [address] = text.match(/https:\S+llms\.txt/)
    assert.equal(address, `${config.url}${config.baseUrl}${index}`)
  })
}
