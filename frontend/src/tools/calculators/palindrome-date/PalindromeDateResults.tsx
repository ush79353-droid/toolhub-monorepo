'use client';

import type { ReactNode } from 'react';
import type { PalindromeDateResult, PalindromeMatch } from './types';
import { FUN_FACTS, RESULT_LIST_LIMIT } from './types';

interface Props {
  result: PalindromeDateResult | null;
  currentIndex: number;
  showDigitString: boolean;
  funFactOpen: boolean;
  hasPartialInput: boolean;
  onNavigate: (index: number) => void;
  onToggleFunFact: () => void;
}

function Section({
  title,
  open,
  onToggle,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <div className="rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4">
      <button
        type="button"
        className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
        onClick={onToggle}
        aria-expanded={open}
      >
        {title}
        <span className="text-xs font-normal text-muted-foreground">
          {open ? 'Hide' : 'Show'}
        </span>
      </button>
      {open ? <div className="mt-3 space-y-2 text-sm text-muted-foreground">{children}</div> : null}
    </div>
  );
}

function CalendarCard({ match }: { match: PalindromeMatch }) {
  const [y, m, d] = match.iso.split('-').map(Number);
  const dt = new Date(Date.UTC(y!, m! - 1, d!));
  const weekday = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    timeZone: 'UTC',
  }).format(dt);
  const monthName = new Intl.DateTimeFormat('en-US', {
    month: 'long',
    timeZone: 'UTC',
  }).format(dt);

  return (
    <div
      className="mx-auto w-full max-w-[14rem] overflow-hidden rounded-2xl border border-border bg-white shadow-sm"
      aria-label={`Highlighted palindrome date ${match.label}`}
    >
      <div className="bg-primary px-3 py-2 text-center text-xs font-semibold uppercase tracking-wide text-primary-foreground">
        {monthName} {y}
      </div>
      <div className="px-3 py-4 text-center">
        <p className="text-xs text-muted-foreground">{weekday}</p>
        <p className="mt-1 text-4xl font-semibold tabular-nums text-accent">
          {d}
        </p>
        <p className="mt-2 text-xs font-medium text-primary">Palindrome day</p>
      </div>
    </div>
  );
}

export function PalindromeDateResults({
  result,
  currentIndex,
  showDigitString,
  funFactOpen,
  hasPartialInput,
  onNavigate,
  onToggleFunFact,
}: Props) {
  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/20 px-4 py-6 text-sm text-muted-foreground"
        role="status"
      >
        {hasPartialInput
          ? 'Enter a valid start and end date to search for palindrome dates.'
          : 'Select a date range and format preferences to find palindrome dates.'}
      </div>
    );
  }

  const current: PalindromeMatch | null =
    result.totalCount > 0
      ? (result.matches[Math.min(currentIndex, result.totalCount - 1)] ?? null)
      : null;
  const position =
    result.totalCount === 0
      ? 0
      : Math.min(currentIndex, result.totalCount - 1) + 1;
  const list = result.matches.slice(0, RESULT_LIST_LIMIT);

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-2xl border border-border bg-muted/20 p-4">
        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          Number of palindrome dates found
        </p>
        <p className="mt-1 text-2xl font-semibold text-accent">
          {result.primaryLabel}
        </p>
        <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
          {result.secondaryLines.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-muted-foreground">
          {result.digitPatternHint}
        </p>
      </div>

      {current ? (
        <div className="space-y-3 rounded-2xl border border-border bg-white p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-medium text-accent">
              {position} of {result.totalCount} palindrome date
              {result.totalCount === 1 ? '' : 's'}
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                className="h-9 rounded-lg border border-border px-3 text-xs font-medium text-accent hover:bg-muted/30 disabled:opacity-40"
                disabled={position <= 1}
                onClick={() => onNavigate(position - 2)}
                aria-label="Previous palindrome date"
              >
                Previous
              </button>
              <button
                type="button"
                className="h-9 rounded-lg border border-border px-3 text-xs font-medium text-accent hover:bg-muted/30 disabled:opacity-40"
                disabled={position >= result.totalCount}
                onClick={() => onNavigate(position)}
                aria-label="Next palindrome date"
              >
                Next
              </button>
            </div>
          </div>

          <CalendarCard match={current} />

          <ul className="space-y-1 text-sm text-muted-foreground">
            <li>
              Date: <span className="text-accent">{current.label}</span>
            </li>
            <li>
              Formatted:{' '}
              <span className="text-accent">{current.formattedDate}</span>
            </li>
            {showDigitString ? (
              <li>
                Palindrome:{' '}
                <span className="font-mono text-accent">
                  {current.palindromeString}
                </span>
              </li>
            ) : null}
            <li>Status: Palindrome</li>
          </ul>
        </div>
      ) : null}

      {result.totalCount > 0 ? (
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[20rem] border-collapse text-left text-sm">
            <thead className="bg-muted/40 text-accent">
              <tr>
                <th className="px-3 py-2 font-semibold">Date</th>
                <th className="px-3 py-2 font-semibold">Formatted</th>
                {showDigitString ? (
                  <th className="px-3 py-2 font-semibold">Palindrome</th>
                ) : null}
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              {list.map((m, i) => (
                <tr
                  key={m.iso}
                  className={`border-t border-border/70 ${
                    i === Math.min(currentIndex, RESULT_LIST_LIMIT - 1)
                      ? 'bg-primary/5'
                      : ''
                  }`}
                >
                  <td className="px-3 py-2">
                    <button
                      type="button"
                      className="text-left text-accent hover:underline"
                      onClick={() => onNavigate(i)}
                    >
                      {m.label}
                    </button>
                  </td>
                  <td className="px-3 py-2 font-mono text-xs">
                    {m.formattedDate}
                  </td>
                  {showDigitString ? (
                    <td className="px-3 py-2 font-mono text-xs">
                      {m.palindromeString}
                    </td>
                  ) : null}
                </tr>
              ))}
            </tbody>
          </table>
          {result.totalCount > RESULT_LIST_LIMIT ? (
            <p className="border-t border-border px-3 py-2 text-xs text-muted-foreground">
              Showing first {RESULT_LIST_LIMIT} of {result.totalCount} matches.
              Use Previous/Next to browse every result.
            </p>
          ) : null}
        </div>
      ) : null}

      <Section title="Fun Fact" open={funFactOpen} onToggle={onToggleFunFact}>
        <ul className="list-disc space-y-2 pl-4">
          {FUN_FACTS.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
      </Section>

      <p className="text-xs text-muted-foreground">{result.modelNote}</p>
      <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
    </div>
  );
}
