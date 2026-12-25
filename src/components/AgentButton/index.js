import React, { useState } from 'react'
import { translate } from '@docusaurus/Translate'
import styles from './styles.module.css'

// The Agent button: a link to the Markdown of the page, which works without JavaScript. A click also copies that text.
const copy = async (url) => {
  const text = fetch(url).then(async (response) => {
    if (!response.ok) throw new Error(`${url}: ${response.status}`)
    return new Blob([await response.text()], { type: 'text/plain' })
  })
  // The promise goes to the clipboard during the click: Safari refuses a copy that starts later.
  await navigator.clipboard.write([new ClipboardItem({ 'text/plain': text })])
}

export default function AgentButton({ url }) {
  const [status, setStatus] = useState('')
  const onClick = () => {
    setStatus('')
    copy(url).then(
      () => setStatus(translate({ id: 'agent.copied', message: 'Markdown copied' })),
      () => setStatus(translate({ id: 'agent.notCopied', message: 'Opened in a new tab, not copied' })),
    )
  }
  return (
    <div className={styles.agent}>
      <span role="status" className={styles.status}>{status}</span>
      <a className="button button--outline button--primary button--sm" href={url} target="_blank" rel="noopener" onClick={onClick}
        title={translate({ id: 'agent.title', message: 'Open this page as Markdown for an AI agent, and copy it' })}>
        🤖 Agent
      </a>
    </div>
  )
}
