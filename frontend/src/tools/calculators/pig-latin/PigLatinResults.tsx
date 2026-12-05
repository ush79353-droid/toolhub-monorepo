'use client';

import type { PigLatinResult } from './types';

interface Props {
  result: PigLatinResult | null;
  copied: boolean;
  onCopy: () => void;
  onDownload: () => void;
}

export function PigLatinResults({
  result,
  copied,
  onCopy,
  onDownload,
}: Props) {
  const empty =
    !result ||
    result.originalText.length === 0 ||
    result.truncatedRejected;

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4">
        <p className="text-sm font-semibold text-accent">
          Pig Latin translation
        </p>
        {empty ? (
          <p className="mt-3 text-sm text-muted-foreground">
            Your Pig Latin translation will appear here.
          </p>
        ) : (
          <pre className="mt-3 max-h-64 overflow-auto whitespace-pre-wrap break-words rounded-lg border border-border bg-white px-3 py-3 font-sans text-sm text-accent">
            {result.translatedText}
          </pre>
        )}
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            className="h-10 rounded-lg border border-border bg-white px-3 text-sm font-medium text-accent disabled:opacity-50"
            onClick={onCopy}
            disabled={empty}
          >
            {copied ? 'Copied' : 'Copy translation'}
          </button>
          <button
            type="button"
            className="h-10 rounded-lg border border-border bg-white px-3 text-sm font-medium text-accent disabled:opacity-50"
            onClick={onDownload}
            disabled={empty}
          >
            Download TXT
          </button>
        </div>
      </div>

      {result && !result.truncatedRejected && result.originalText.length > 0 ? (
        <div className="grid gap-2 sm:grid-cols-2">
          <Stat
            label="Original words"
            value={String(result.stats.wordCount)}
          />
          <Stat
            label="Original characters"
            value={String(result.stats.characterCount)}
          />
          <Stat
            label="Characters (no spaces)"
            value={String(result.stats.characterCountNoSpaces)}
          />
          <Stat
            label="Translated characters"
            value={String(result.stats.translatedCharacterCount)}
          />
        </div>
      ) : null}

      {result?.truncatedRejected ? (
        <p className="text-xs text-destructive" role="alert">
          Input is too long. Shorten the text to translate.
        </p>
      ) : null}

      {result ? (
        <p className="text-xs text-muted-foreground">{result.modelNote}</p>
      ) : null}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-white px-3 py-3">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 text-sm font-semibold text-accent">{value}</p>
    </div>
  );
}
