'use client';

import type { UpsideDownTextResult } from './types';

interface Props {
  result: UpsideDownTextResult | null;
  copiedId: string | null;
  onCopyResult: () => void;
  onCopyBoth: () => void;
}

export function UpsideDownTextResults({
  result,
  copiedId,
  onCopyResult,
  onCopyBoth,
}: Props) {
  if (!result) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground">
        Enter some text above to generate upside-down text.
      </div>
    );
  }

  if (result.truncatedRejected) {
    return (
      <div
        className="rounded-xl border border-destructive/40 bg-destructive/5 px-4 py-6 text-center text-sm text-destructive"
        role="alert"
      >
        Input is over the character limit. Shorten your text to generate output.
      </div>
    );
  }

  if (!result.transformedText) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground">
        Enter some text above to generate upside-down text.
      </div>
    );
  }

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-sm font-semibold text-accent">
            Your upside-down text
          </p>
          <p className="text-xs text-muted-foreground">
            Mode: {result.mode}
            {result.unsupportedCharacterCount > 0
              ? ` · ${result.unsupportedCharacterCount} unsupported grapheme${
                  result.unsupportedCharacterCount === 1 ? '' : 's'
                } kept as-is`
              : ''}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className="h-9 rounded-lg border border-border px-3 text-xs text-accent hover:bg-muted/20"
            onClick={onCopyBoth}
            aria-label="Copy original and upside-down text"
          >
            {copiedId === 'both' ? 'Copied both!' : 'Copy both'}
          </button>
          <button
            type="button"
            className="h-9 rounded-lg border border-accent bg-accent px-3 text-xs font-medium text-white hover:opacity-90"
            onClick={onCopyResult}
            aria-label="Copy upside-down text"
          >
            {copiedId === 'result' ? 'Copied!' : 'Copy text'}
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-white px-3 py-3 sm:px-4">
        <pre
          className="max-h-56 overflow-auto whitespace-pre-wrap break-words rounded-lg bg-muted/30 px-3 py-3 text-base leading-relaxed text-accent"
          tabIndex={0}
          dir="auto"
          aria-label="Upside-down text output"
        >
          {result.transformedText}
        </pre>
      </div>

      <p className="text-xs text-muted-foreground">{result.modelNote}</p>
    </div>
  );
}
