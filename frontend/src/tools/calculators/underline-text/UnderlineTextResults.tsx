'use client';

import type { UnderlineStyle, UnderlineTextResult } from './types';

interface Props {
  result: UnderlineTextResult | null;
  copiedId: string | null;
  onCopy: (id: UnderlineStyle | 'all', value: string) => void;
  onCopyAll: () => void;
}

export function UnderlineTextResults({
  result,
  copiedId,
  onCopy,
  onCopyAll,
}: Props) {
  if (!result) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground">
        Type text above to preview Unicode underline styles.
      </div>
    );
  }

  if (result.truncatedRejected) {
    return (
      <div
        className="rounded-xl border border-destructive/40 bg-destructive/5 px-4 py-6 text-center text-sm text-destructive"
        role="alert"
      >
        Input is over the character limit. Shorten your text to generate styles.
      </div>
    );
  }

  if (result.variants.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground">
        Enter text to see continuous, separated, double, wavy, and dotted
        underlines.
      </div>
    );
  }

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-sm font-semibold text-accent">
            Your underlined text
          </p>
          <p className="text-xs text-muted-foreground">
            {result.variants.length} styles · {result.graphemeCount} graphemes ·{' '}
            {result.wordCount} word{result.wordCount === 1 ? '' : 's'}
          </p>
        </div>
        <button
          type="button"
          className="h-9 rounded-lg border border-accent bg-accent px-3 text-xs font-medium text-white hover:opacity-90"
          onClick={onCopyAll}
          aria-label="Copy all underline styles"
        >
          {copiedId === 'all' ? 'Copied all!' : 'Copy all styles'}
        </button>
      </div>

      {result.variants.map((row) => (
        <div
          key={row.id}
          className="rounded-xl border border-border bg-white px-3 py-3 sm:px-4"
        >
          <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold text-accent">{row.label}</h3>
              <p className="text-xs text-muted-foreground">{row.description}</p>
            </div>
            <button
              type="button"
              className="h-9 rounded-lg border border-accent bg-accent px-3 text-xs font-medium text-white hover:opacity-90"
              onClick={() => onCopy(row.id, row.output)}
              aria-label={`Copy ${row.label}`}
            >
              {copiedId === row.id ? 'Copied!' : 'Copy'}
            </button>
          </div>
          <pre
            className="max-h-48 overflow-auto whitespace-pre-wrap break-words rounded-lg bg-muted/30 px-3 py-3 text-base leading-loose text-accent"
            tabIndex={0}
            dir="auto"
            aria-label={`${row.label} output`}
          >
            {row.output || ' '}
          </pre>
        </div>
      ))}

      <p className="text-xs text-muted-foreground">{result.modelNote}</p>
    </div>
  );
}
