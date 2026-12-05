'use client';

import type { YesNoAnswer, YesNoGeneratorResult } from './types';
import { formatDecision } from './calculation';

interface Props {
  result: YesNoGeneratorResult;
  question: string;
  isAnimating: boolean;
  historyOpen: boolean;
  copiedId: string | null;
  onGenerate: () => void;
  onCopy: () => void;
  onShare: () => void;
  onClearHistory: () => void;
  onToggleHistory: () => void;
  generateDisabled: boolean;
}

export function YesOrNoResults({
  result,
  question,
  isAnimating,
  historyOpen,
  copiedId,
  onGenerate,
  onCopy,
  onShare,
  onClearHistory,
  onToggleHistory,
  generateDisabled,
}: Props) {
  const answer = result.currentAnswer;
  const yesTone = answer === 'YES';
  const noTone = answer === 'NO';

  return (
    <div className="space-y-4">
      <div className="text-center">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          The generator says…
        </p>
        {question.trim() ? (
          <p className="mt-1 text-sm text-muted-foreground">
            “{question.trim()}”
          </p>
        ) : null}

        <div
          className={`mx-auto mt-3 flex min-h-[7.5rem] max-w-sm items-center justify-center rounded-2xl border px-4 py-6 transition-all duration-300 motion-reduce:transition-none ${
            yesTone
              ? 'border-primary/40 bg-primary/10'
              : noTone
                ? 'border-accent/40 bg-accent/10'
                : 'border-dashed border-border bg-muted/10'
          } ${isAnimating ? 'scale-95 opacity-60' : 'scale-100 opacity-100'}`}
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >
          {isAnimating ? (
            <p className="text-sm font-medium text-muted-foreground">
              Deciding…
            </p>
          ) : answer ? (
            <p
              className={`text-4xl font-bold tracking-wide sm:text-5xl ${
                yesTone ? 'text-primary' : 'text-accent'
              }`}
            >
              {formatDecision(answer as YesNoAnswer)}
              <span className="sr-only">
                {yesTone ? ' Yes' : ' No'}
              </span>
            </p>
          ) : (
            <p className="text-sm text-muted-foreground">
              Press generate for a random YES or NO.
            </p>
          )}
        </div>

        <button
          type="button"
          className="mt-4 h-11 min-w-[10rem] rounded-xl bg-primary px-5 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-50"
          onClick={onGenerate}
          disabled={generateDisabled}
        >
          {answer ? 'Generate again' : 'Generate answer'}
        </button>

        <div className="mt-3 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            className="h-9 rounded-lg border border-border bg-white px-3 text-xs text-accent disabled:opacity-50"
            disabled={!answer || isAnimating}
            onClick={onCopy}
          >
            {copiedId === 'answer' ? 'Copied!' : 'Copy answer'}
          </button>
          <button
            type="button"
            className="h-9 rounded-lg border border-border bg-white px-3 text-xs text-accent disabled:opacity-50"
            disabled={!answer || isAnimating}
            onClick={onShare}
          >
            {copiedId === 'share' ? 'Shared / copied!' : 'Share answer'}
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-white px-3 py-3 sm:px-4">
        <p className="text-sm font-semibold text-accent">Session statistics</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Based on the last {result.history.length} recorded decision
          {result.history.length === 1 ? '' : 's'} (max 50 kept).
        </p>
        <ul className="mt-2 grid grid-cols-2 gap-2 text-sm sm:grid-cols-4">
          <li className="rounded-lg bg-muted/20 px-2 py-2">
            <span className="block text-xs text-muted-foreground">Total</span>
            <span className="font-semibold tabular-nums text-accent">
              {result.stats.total}
            </span>
          </li>
          <li className="rounded-lg bg-muted/20 px-2 py-2">
            <span className="block text-xs text-muted-foreground">YES</span>
            <span className="font-semibold tabular-nums text-primary">
              {result.stats.yesCount} ({result.stats.yesPercentage}%)
            </span>
          </li>
          <li className="rounded-lg bg-muted/20 px-2 py-2">
            <span className="block text-xs text-muted-foreground">NO</span>
            <span className="font-semibold tabular-nums text-accent">
              {result.stats.noCount} ({result.stats.noPercentage}%)
            </span>
          </li>
          <li className="rounded-lg bg-muted/20 px-2 py-2">
            <span className="block text-xs text-muted-foreground">Current</span>
            <span className="font-semibold text-accent">
              {answer ?? '—'}
            </span>
          </li>
        </ul>
      </div>

      <div className="rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4">
        <button
          type="button"
          className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
          onClick={onToggleHistory}
          aria-expanded={historyOpen}
        >
          Decision history
          <span className="text-xs font-normal text-muted-foreground">
            {historyOpen ? 'Hide' : 'Show'}
          </span>
        </button>
        {historyOpen ? (
          <div className="mt-3 space-y-2">
            {result.history.length === 0 ? (
              <p className="text-xs text-muted-foreground">
                No decisions yet this session. History stays in memory only.
              </p>
            ) : (
              <ul className="max-h-56 space-y-2 overflow-auto">
                {result.history.map((e, i) => (
                  <li
                    key={e.id}
                    className="rounded-lg border border-border bg-white px-3 py-2 text-sm"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs text-muted-foreground">
                        #{result.history.length - i}
                      </span>
                      <span
                        className={`text-xs font-semibold ${
                          e.answer === 'YES' ? 'text-primary' : 'text-accent'
                        }`}
                      >
                        {e.answer}
                      </span>
                    </div>
                    {e.question ? (
                      <p className="mt-1 text-xs text-muted-foreground">
                        {e.question}
                      </p>
                    ) : (
                      <p className="mt-1 text-xs text-muted-foreground">
                        (no question)
                      </p>
                    )}
                    <p className="mt-0.5 text-[10px] text-muted-foreground">
                      {new Date(e.createdAt).toLocaleString()}
                    </p>
                  </li>
                ))}
              </ul>
            )}
            <button
              type="button"
              className="rounded-lg border border-border bg-white px-2.5 py-1.5 text-xs text-accent disabled:opacity-50"
              disabled={result.history.length === 0}
              onClick={onClearHistory}
            >
              Clear history
            </button>
          </div>
        ) : null}
      </div>

      <p className="text-xs text-muted-foreground">{result.modelNote}</p>
    </div>
  );
}
