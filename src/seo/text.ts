import { isValidElement, type ReactNode } from 'react';

const BLOCK_TAGS = new Set(['p', 'div', 'ul', 'ol', 'li', 'br', 'h1', 'h2', 'h3', 'h4', 'section']);

/**
 * Flattens rich content (strings and simple JSX such as <strong>, <ul>, <br/>) into plain text, so the
 * existing content in src/data/content.tsx can feed structured data and llms.txt without duplication.
 * List items are returned as separate lines prefixed with "- ".
 */
export function toPlainText(node: ReactNode): string {
  return collapse(walk(node));
}

function walk(node: ReactNode): string {
  if (node === null || node === undefined || typeof node === 'boolean') return '';
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(walk).join('');
  if (isValidElement<{ children?: ReactNode }>(node)) {
    const inner = walk(node.props.children);
    const tag = typeof node.type === 'string' ? node.type : '';
    if (tag === 'li') return `\n- ${inner.trim()}\n`;
    if (tag === 'br') return '\n';
    if (BLOCK_TAGS.has(tag)) return `\n${inner}\n`;
    return inner;
  }
  return '';
}

function collapse(text: string) {
  return text
    .split('\n')
    .map((line) => line.replace(/\s+/g, ' ').trim())
    .filter(Boolean)
    .join('\n');
}

/** Single-line variant for descriptions and schema fields. */
export function toSingleLine(node: ReactNode): string {
  return toPlainText(node)
    .split('\n')
    .map((line) => line.replace(/^- /, ''))
    .map((line) => (/[.:;!?]$/.test(line) ? line : `${line}.`))
    .join(' ');
}
