import { Fragment, ReactNode } from 'react'
import type { PTBlock, PTSpan } from './sanity'

function renderSpan(span: PTSpan, markDefs: PTBlock['markDefs'] = [], key: number) {
  let node: ReactNode = span.text.split('\n').map((line, i, arr) => (
    <Fragment key={i}>
      {line}
      {i < arr.length - 1 && <br />}
    </Fragment>
  ))
  for (const mark of span.marks || []) {
    if (mark === 'em') node = <em>{node}</em>
    else if (mark === 'strong') node = <strong>{node}</strong>
    else if (mark === 'underline') node = <u>{node}</u>
    else {
      const def = markDefs?.find((d) => d._key === mark)
      if (def?.href) node = <a href={def.href} target="_blank" rel="noopener noreferrer">{node}</a>
    }
  }
  return <Fragment key={key}>{node}</Fragment>
}

export default function PortableText({ blocks }: { blocks: PTBlock[] }) {
  const out: ReactNode[] = []
  let list: ReactNode[] = []
  const flush = () => {
    if (list.length) out.push(<ul key={`ul-${out.length}`}>{list}</ul>)
    list = []
  }
  blocks.forEach((b, i) => {
    if (b._type !== 'block') return
    const kids = (b.children || []).map((s, j) => renderSpan(s, b.markDefs, j))
    if (b.listItem) {
      list.push(<li key={b._key || i}>{kids}</li>)
      return
    }
    flush()
    const Tag = (['h2', 'h3', 'h4', 'blockquote'].includes(b.style || '') ? b.style : 'p') as any
    out.push(<Tag key={b._key || i}>{kids}</Tag>)
  })
  flush()
  return <>{out}</>
}
