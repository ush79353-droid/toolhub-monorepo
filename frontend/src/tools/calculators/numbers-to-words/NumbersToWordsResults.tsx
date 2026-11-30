'use client';

import {
  CASE_LABELS,
  ENGLISH_LABELS,
  MODE_LABELS,
  NUMBERING_LABELS,
  type NumbersToWordsResult,
} from './types';

interface Props {
  result: NumbersToWordsResult | null;
  empty: boolean;
}

export function NumbersToWordsResults({ result, empty }: Props) {
  if (empty && !result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Enter a number to see it written in English words.
      </div>
    );
  }

  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Fix the input to convert.
      </div>
    );
  }

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-border bg-muted/15 px-4 py-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Number in words
        </p>
        <p className="mt-2 text-lg font-semibold leading-snug text-accent break-words">
          {result.words}
        </p>
      </div>

      <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 text-sm sm:grid-cols-2">
        <div className="sm:col-span-2">
          <dt className="text-xs text-muted-foreground">Number entered</dt>
          <dd className="font-semibold tabular-nums text-accent break-all">
            {result.groupedDisplay}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Conversion mode</dt>
          <dd className="font-semibold text-accent">
            {MODE_LABELS[result.mode]}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Letter case</dt>
          <dd className="font-semibold text-accent">
            {CASE_LABELS[result.letterCase]}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Numbering system</dt>
          <dd className="font-semibold text-accent">
            {NUMBERING_LABELS[result.numbering]}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Language</dt>
          <dd className="font-semibold text-accent">
            {ENGLISH_LABELS[result.english]}
          </dd>
        </div>
      </dl>

      {result.checkPreview ? (
        <div className="rounded-xl border border-border bg-white px-4 py-3">
          <p className="text-xs font-semibold text-accent">
            Check preview (educational example)
          </p>
          <pre className="mt-2 whitespace-pre-wrap font-sans text-xs leading-relaxed text-muted-foreground">
            {result.checkPreview}
          </pre>
        </div>
      ) : null}
    </div>
  );
}
