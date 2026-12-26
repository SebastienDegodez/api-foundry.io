// A list whose every item is "[Page](page.md): what you find there" is shown as cards.
// The source stays a plain list, which is what GitHub and the agent mode read.

const isCard = (item) => {
  const [paragraph, ...others] = item.children
  if (others.length || paragraph?.type !== 'paragraph') return false
  const [link, text] = paragraph.children
  return link?.type === 'link' && text?.type === 'text' && /^\s*: /.test(text.value)
}

const toCard = (item) => {
  const text = item.children[0].children[1]
  text.value = text.value.replace(/^\s*: ([\s\S])/, (_, first) => first.toUpperCase())
}

const visit = (node) => {
  if (node.type === 'list' && !node.ordered && node.children.length && node.children.every(isCard)) {
    node.children.forEach(toCard)
    node.data = { ...node.data, hProperties: { ...node.data?.hProperties, className: ['cards'] } }
    return
  }
  node.children?.forEach(visit)
}

export default function cards() {
  return visit
}
