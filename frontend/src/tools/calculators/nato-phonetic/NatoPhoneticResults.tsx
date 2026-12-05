'use client';

import { getDigitPronunciations, getNatoAlphabet } from './mappings';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import type { NatoPhoneticResult } from './types';
import * as React from 'react';

interface Props {
  result: NatoPhoneticResult | null;
  chartSearch: string;
  onChartSearch: (q: string) => void;
  speaking: boolean;
  onSpeak: () => void;
  canSpeak: boolean;
}

export function NatoPhoneticResults({
  result,
  chartSearch,
  onChartSearch,
  speaking,
  onSpeak,
  canSpeak,
}: Props) {
  const [copiedWord, setCopiedWord] = React.useState<string | null>(null);

  const alphabet = getNatoAlphabet().filter((row) => {
    const q = chartSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      row.letter.toLowerCase().includes(q) ||
      row.word.toLowerCase().includes(q)
    );
  });
  const digits = getDigitPronunciations();

  const copyWord = async (word: string) => {
    if (await copyTextToClipboard(word)) {
      setCopiedWord(word);
      window.setTimeout(() => setCopiedWord(null), 1500);
    }
  };

  return (
    <div className="space-y-3" aria-live="polite">
      {!result || result.output === '' ? (
        <div className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground">
          Enter text or NATO code words to see the translation.
        </div>
      ) : (
        <>
          <div className="rounded-xl border border-accent/30 bg-accent/5 px-4 py-4">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Translation
            </p>
            <pre className="mt-2 max-h-48 overflow-auto whitespace-pre-wrap break-words text-base font-semibold text-accent">
              {result.output}
            </pre>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                className="h-9 rounded-lg border border-accent bg-accent px-3 text-xs font-medium text-white"
                onClick={onSpeak}
                disabled={!canSpeak || !result.output}
              >
                {speaking
                  ? 'Stop speech'
                  : canSpeak
                    ? 'Listen to translation'
                    : 'Speech unavailable'}
              </button>
            </div>
          </div>

          <div className="grid gap-2 sm:grid-cols-3">
            <Stat
              label="Code words / tokens"
              value={String(result.stats.natoCodeWords || result.stats.recognizedTokens)}
            />
            <Stat
              label="Letters / digits"
              value={`${result.stats.lettersConverted} / ${result.stats.digitsConverted}`}
            />
            <Stat
              label="Unknown tokens"
              value={String(result.stats.unknownTokenCount)}
            />
          </div>

          {result.warnings.length > 0 ? (
            <ul className="list-disc space-y-1 pl-5 text-xs text-destructive">
              {result.warnings.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          ) : null}
          <p className="text-xs text-muted-foreground">{result.modelNote}</p>
        </>
      )}

      <div className="rounded-xl border border-border bg-white px-3 py-3 sm:px-4">
        <p className="text-sm font-semibold text-accent">NATO alphabet chart</p>
        <input
          type="search"
          className="mt-2 h-11 w-full rounded-lg border border-border px-3 text-sm"
          placeholder="Filter letters or words…"
          value={chartSearch}
          onChange={(e) => onChartSearch(e.target.value)}
          aria-label="Filter NATO alphabet chart"
        />
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[16rem] text-left text-sm">
            <thead className="bg-muted/40 text-xs uppercase text-muted-foreground">
              <tr>
                <th className="px-2 py-2">Letter</th>
                <th className="px-2 py-2">Code word</th>
                <th className="px-2 py-2">Copy</th>
              </tr>
            </thead>
            <tbody>
              {alphabet.map((row) => (
                <tr key={row.letter} className="border-t border-border">
                  <td className="px-2 py-1.5 font-semibold text-accent">
                    {row.letter}
                  </td>
                  <td className="px-2 py-1.5">{row.word}</td>
                  <td className="px-2 py-1.5">
                    <button
                      type="button"
                      className="h-8 rounded border border-border px-2 text-xs"
                      onClick={() => void copyWord(row.word)}
                    >
                      {copiedWord === row.word ? 'Copied' : 'Copy'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-white px-3 py-3 sm:px-4">
        <p className="text-sm font-semibold text-accent">Digit pronunciations</p>
        <div className="mt-2 grid gap-3 sm:grid-cols-2">
          <DigitTable title="Aviation" rows={digits.aviation} />
          <DigitTable title="Ordinary English" rows={digits.ordinary} />
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-white px-3 py-3">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-0.5 text-sm font-semibold text-accent">{value}</p>
    </div>
  );
}

function DigitTable({
  title,
  rows,
}: {
  title: string;
  rows: readonly { digit: string; word: string }[];
}) {
  return (
    <div>
      <p className="text-xs font-medium text-muted-foreground">{title}</p>
      <ul className="mt-1 space-y-0.5 text-sm text-accent">
        {rows.map((r) => (
          <li key={`${title}-${r.digit}`}>
            {r.digit} → {r.word}
          </li>
        ))}
      </ul>
    </div>
  );
}
