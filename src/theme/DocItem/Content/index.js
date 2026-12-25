import React from 'react'
import Content from '@theme-original/DocItem/Content'
import { useDoc } from '@docusaurus/plugin-content-docs/client'
import useBaseUrl from '@docusaurus/useBaseUrl'
import AgentButton from '@site/src/components/AgentButton'
import { markdownPathOf, servedPathOf } from '@site/plugins/agent-mode/paths.mjs'

export default function ContentWithAgentButton(props) {
  const { metadata } = useDoc()
  const page = servedPathOf(metadata.permalink, useBaseUrl('/'))
  return (
    <>
      <AgentButton url={markdownPathOf(page)} />
      <Content {...props} />
    </>
  )
}
