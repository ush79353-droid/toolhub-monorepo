'use client';

import { MODE_LABELS, type ReverseTextResult } from './types';

interface Props {
  result: ReverseTextResult | null;
  original: string;
  onCopyOutput: () => void;
  onCopyOriginal: () => void;
  copied: 'out' | 'in' | null;
}

export function ReverseTextResults({
  result,
  original,
  onCopyOutput,
  onCopyOriginal,
  copied,
}: Props) {
  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Your reversed text will appear here.
      </div>
    );
  }

  const empty = original.length === 0;

  return (
    <div className="space-y-3">
      <div>
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <p className="text-[13px] font-medium text-accent">Reversed Text</p>
          <span className="text-xs text-muted-foreground">
            {MODE_LABELS[result.mode]}
          </span>
        </div>
        <div
          className="min-h-[140px] w-full rounded-lg border border-border bg-muted/15 px-3 py-2.5 text-sm text-accent whitespace-pre-wrap break-words"
          dir="auto"
          aria-live="polite"
          aria-atomic="false"
        >
          {empty ? (
            <span className="text-muted-foreground">
              Your reversed text will appear here.
            </span>
          ) : (
            result.output
          )}
        </div>
        {result.mode === 'mirror' && result.mirrorUnsupported.length > 0 ? (
          <p className="mt-1 text-xs text-amber-800">
            Unsupported for mapping:{' '}
            {result.mirrorUnsupported.slice(0, 12).join(' ')}
            {result.mirrorUnsupported.length > 12 ? '…' : ''}
          </p>
        ) : null}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-border bg-white px-3 py-3">
          <div className="mb-1 flex items-center justify-between">
            <p className="text-xs font-semibold text-accent">Original</p>
            <button
              type="button"
              className="text-xs text-accent hover:underline"
              onClick={onCopyOriginal}
              disabled={empty}
            >
              {copied === 'in' ? 'Copied' : 'Copy'}
            </button>
          </div>
          <p
            className="max-h-32 overflow-auto text-xs text-muted-foreground whitespace-pre-wrap break-words"
            dir="auto"
          >
            {empty ? '—' : original}
          </p>
        </div>
        <div className="rounded-xl border border-border bg-white px-3 py-3">
          <div className="mb-1 flex items-center justify-between">
            <p className="text-xs font-semibold text-accent">Reversed</p>
            <button
              type="button"
              className="text-xs text-accent hover:underline"
              onClick={onCopyOutput}
              disabled={empty}
            >
              {copied === 'out' ? 'Copied' : 'Copy'}
            </button>
          </div>
          <p
            className="max-h-32 overflow-auto text-xs text-muted-foreground whitespace-pre-wrap break-words"
            dir="auto"
          >
            {empty ? '—' : result.output}
          </p>
        </div>
      </div>

      <dl className="grid grid-cols-2 gap-2 rounded-xl border border-border bg-white px-4 py-3 text-xs sm:grid-cols-3">
        <div>
          <dt className="text-muted-foreground">Graphemes</dt>
          <dd className="font-semibold tabular-nums text-accent">
            {result.stats.graphemes}
          </dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Code points</dt>
          <dd className="font-semibold tabular-nums text-accent">
            {result.stats.codePoints}
          </dd>
        </div>
        <div>
          <dt className="text-muted-foreground">UTF-16 units</dt>
          <dd className="font-semibold tabular-nums text-accent">
            {result.stats.codeUnits}
          </dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Words</dt>
          <dd className="font-semibold tabular-nums text-accent">
            {result.stats.words}
          </dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Lines</dt>
          <dd className="font-semibold tabular-nums text-accent">
            {result.stats.lines}
          </dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Sentences</dt>
          <dd className="font-semibold tabular-nums text-accent">
            {result.stats.sentences}
          </dd>
        </div>
        <div className="col-span-2 sm:col-span-3">
          <dt className="text-muted-foreground">Non-whitespace</dt>
          <dd className="font-semibold tabular-nums text-accent">
            {result.stats.nonWhitespace}
          </dd>
        </div>
      </dl>

      {result.palindrome != null ? (
        <div className="rounded-xl border border-border bg-white px-4 py-3 text-sm">
          <p className="text-xs font-semibold text-accent">Palindrome checker</p>
          <p className="mt-1 font-semibold text-accent">
            {result.palindrome === 'empty'
              ? 'Empty input / insufficient content'
              : result.palindrome === 'palindrome'
                ? 'Palindrome'
                : 'Not a palindrome'}
          </p>
        </div>
      ) : null}
    </div>
  );
}
