import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';

export type InlineToken =
  | { kind: 'text'; text: string }
  | { kind: 'code'; text: string }
  | { kind: 'bold'; text: string }
  | { kind: 'link'; text: string; href: string; internal: boolean };

const PATTERN = /`([^`]+)`|\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;

/** Splits text with `code`, **bold** and [label](url) markers into tokens. */
export function tokenizeInline(text: string): InlineToken[] {
  const tokens: InlineToken[] = [];
  let last = 0;
  for (const m of text.matchAll(PATTERN)) {
    const index = m.index ?? 0;
    if (index > last) tokens.push({ kind: 'text', text: text.slice(last, index) });
    if (m[1] !== undefined) {
      tokens.push({ kind: 'code', text: m[1] });
    } else if (m[2] !== undefined) {
      tokens.push({ kind: 'bold', text: m[2] });
    } else {
      const href = m[4];
      const internal = href.startsWith('/');
      // Only allow site-relative or http(s) links.
      if (internal || /^https?:\/\//.test(href)) {
        tokens.push({ kind: 'link', text: m[3], href, internal });
      } else {
        tokens.push({ kind: 'text', text: m[3] });
      }
    }
    last = index + m[0].length;
  }
  if (last < text.length) tokens.push({ kind: 'text', text: text.slice(last) });
  return tokens;
}

@Component({
  selector: 'app-inline-text',
  imports: [RouterLink],
  // Kept on one logical line on purpose: whitespace between blocks would render as stray spaces.
  template:
    '@for (t of tokens(); track $index) {' +
    '@switch (t.kind) {' +
    '@case (\'code\') {<code class="rounded-md border border-border bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">{{ t.text }}</code>}' +
    '@case (\'bold\') {<strong class="font-semibold text-foreground">{{ t.text }}</strong>}' +
    '@case (\'link\') {' +
    '@if (t.kind === \'link\' && t.internal) {<a [routerLink]="t.href" class="font-medium text-foreground underline decoration-brand/50 underline-offset-4 transition-colors hover:decoration-brand">{{ t.text }}</a>}' +
    '@else if (t.kind === \'link\') {<a [href]="t.href" target="_blank" rel="noopener noreferrer" class="font-medium text-foreground underline decoration-brand/50 underline-offset-4 transition-colors hover:decoration-brand">{{ t.text }}</a>}' +
    '}' +
    '@default {{{ t.text }}}' +
    '}' +
    '}',
})
export class InlineText {
  readonly text = input.required<string>();
  protected readonly tokens = computed(() => tokenizeInline(this.text()));
}
