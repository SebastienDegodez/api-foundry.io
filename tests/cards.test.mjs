import assert from 'node:assert/strict'
import { test } from 'node:test'
import cards from '../plugins/cards/index.mjs'

const text = (value) => ({ type: 'text', value })
const link = (label) => ({ type: 'link', url: 'page.md', children: [text(label)] })
const item = (...children) => ({ type: 'listItem', children: [{ type: 'paragraph', children }] })
const list = (...children) => ({ type: 'list', ordered: false, children })
const show = (tree) => (cards()(tree), tree)

test('shows a list of links and their descriptions as cards', () => {
  const cardList = list(item(link('Quickstart'), text(': run the sample.')), item(link('Démarrage'), text(' : lancer l’exemple.')))
  show({ type: 'root', children: [cardList] })
  assert.deepEqual(cardList.data.hProperties.className, ['cards'])
  assert.deepEqual(cardList.children.map((card) => card.children[0].children[1].value), ['Run the sample.', 'Lancer l’exemple.'])
})

test('leaves a list alone when one of its items is not a link with a description', () => {
  const plain = list(item(link('Quickstart'), text(': run the sample.')), item(text('Docker, running')))
  show({ type: 'root', children: [plain] })
  assert.equal(plain.data, undefined)
  assert.equal(plain.children[0].children[0].children[1].value, ': run the sample.')
})

test('leaves an ordered list alone: its order is a procedure', () => {
  const steps = { ...list(item(link('Audit'), text(': open it.'))), ordered: true }
  show({ type: 'root', children: [steps] })
  assert.equal(steps.data, undefined)
})
