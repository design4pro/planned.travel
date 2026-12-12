/**
 * The words of a restricted-markdown body without its marks, on one line — for a preview that has
 * room for a sentence and none for formatting.
 */
import { parse } from './parse'
import type { MarkdownBlock, MarkdownInline } from './parse'

function inline(nodes: ReadonlyArray<MarkdownInline>): string {
  return nodes
    .map((node) => {
      if (node.type === 'text' || node.type === 'codeSpan') return node.value
      if (node.type === 'hardBreak') return ' '
      return inline(node.children)
    })
    .join('')
}

function block(node: MarkdownBlock): string {
  switch (node.type) {
    case 'paragraph':
    case 'heading':
      return inline(node.children)
    case 'list':
      return node.items.map(inline).join(' ')
    case 'code':
      return node.value
    case 'quote':
      return node.children.map(block).join(' ')
    case 'table':
      return [node.header, ...node.rows]
        .flatMap((row) => row.map(inline))
        .join(' ')
    case 'thematicBreak':
      return ''
  }
}

export function plainText(source: string): string {
  return parse(source).map(block).join(' ').replace(/\s+/g, ' ').trim()
}
