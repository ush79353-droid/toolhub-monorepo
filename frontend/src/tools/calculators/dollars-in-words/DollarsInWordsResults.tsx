'use client';

import { copyTextToClipboard } from '@/tools/shared/clipboard';
import * as React from 'react';
import type { DollarsInWordsResult } from './types';
import { CURRENCIES } from './types';

interface Props {
  result: DollarsInWordsResult | null;
}

export function DollarsInWordsResults({ result }: Props) {
  const [copiedWords, setCopiedWords] = React.useState(false);

  if (!result) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground">
        Enter an amount to see it written in words.
      </div>
    );
  }

  const meta = CURRENCIES[result.currency];

  const copyWords = async () => {
    if (await copyTextToClipboard(result.words)) {
      setCopiedWords(true);
      window.setTimeout(() => setCopiedWords(false), 2000);
    }
  };

  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-border bg-gradient-to-br from-muted/40 to-white px-4 py-4 sm:px-5">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Amount in words
        </p>
        <p className="mt-2 text-lg font-semibold leading-snug text-accent sm:text-xl break-words">
          {result.words}
        </p>
        <dl className="mt-3 grid gap-1 text-xs text-muted-foreground sm:grid-cols-2">
          <div>
            <dt className="inline font-medium text-accent">Entered: </dt>
            <dd className="inline tabular-nums">{result.formattedAmount}</dd>
          </div>
          <div>
            <dt className="inline font-medium text-accent">Currency: </dt>
            <dd className="inline">
              {meta.name} ({result.currency})
            </dd>
          </div>
          <div>
            <dt className="inline font-medium text-accent">Case: </dt>
            <dd className="inline">{result.letterCase}</dd>
          </div>
          <div>
            <dt className="inline font-medium text-accent">Format: </dt>
            <dd className="inline">{result.format}</dd>
          </div>
        </dl>
        <button
          type="button"
          onClick={() => void copyWords()}
          className="mt-3 rounded-lg border border-border bg-white px-3 py-2 text-xs font-semibold text-accent hover:bg-muted/20"
        >
          {copiedWords ? 'Words copied' : 'Copy words only'}
        </button>
      </div>

      {result.warnings.length > 0 ? (
        <ul className="space-y-1 text-xs text-amber-800">
          {result.warnings.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
      ) : null}

      <p className="text-[11px] leading-relaxed text-muted-foreground">
        Number-to-words only — currency selection changes unit names, not
        exchange rates. Check-writing text is a formatting aid, not a legal
        guarantee of check validity.
      </p>
    </div>
  );
}
