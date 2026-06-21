/**
 * Unicode / ASCII glyphs for CLI output.
 *
 * Minimal retained version — only provides the glyph objects
 * consumed by the CLI and MCP tools. The shimmer/progress animation
 * modules have been removed.
 */

export interface Glyphs {
  ok: string;
  err: string;
  warn: string;
  info: string;
  dash: string;
  rail: string;
  treeLast: string;
  treeBranch: string;
  treePipe: string;
}

function supportsUnicode(): boolean {
  if (process.env.CODEGRAPH_ASCII === '1') return false;
  if (process.env.CODEGRAPH_UNICODE === '1') return true;
  if (process.platform === 'win32') return true;
  return process.env.TERM !== 'linux';
}

const unicode: Glyphs = {
  ok: '✓',
  err: '✗',
  warn: '⚠',
  info: 'ℹ',
  dash: '—',
  rail: '│',
  treeLast: '└── ',
  treeBranch: '├── ',
  treePipe: '│   ',
};

const ascii: Glyphs = {
  ok: 'OK',
  err: 'ERR',
  warn: '!',
  info: 'i',
  dash: '-',
  rail: '|',
  treeLast: '`-- ',
  treeBranch: '|-- ',
  treePipe: '|   ',
};

export function getGlyphs(): Glyphs {
  return supportsUnicode() ? unicode : ascii;
}
