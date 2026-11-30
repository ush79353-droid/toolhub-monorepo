'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { formatCurrencyValue } from '@/tools/shared/currency';
import { formatResultSummary, liveLaborCost, roundN } from './calculation';
import { MeetingCostForm } from './MeetingCostForm';
import { MeetingCostResults } from './MeetingCostResults';
import {
  createBlankInput,
  createEmptyInput,
  type MeetingCostFieldErrors,
  type MeetingCostInput,
  type MeetingCostResult,
} from './types';
import { evaluateMeetingCost } from './validation';

function inputsEqual(a: MeetingCostInput, b: MeetingCostInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

function formatElapsed(seconds: number): string {
  const s = Math.floor(seconds);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

export function MeetingCostCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateMeetingCost(initial);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<MeetingCostFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<MeetingCostResult | null>(
    () => initialEval.result
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  // Live timer — labor only; wall-clock based for tab visibility
  const [timerRunning, setTimerRunning] = React.useState(false);
  const [elapsedSec, setElapsedSec] = React.useState(0);
  const startedAtRef = React.useRef<number | null>(null);
  const accumulatedRef = React.useRef(0);

  React.useEffect(() => {
    if (!timerRunning) return;
    const tick = () => {
      if (startedAtRef.current == null) return;
      const now = performance.now();
      setElapsedSec(
        accumulatedRef.current + (now - startedAtRef.current) / 1000
      );
    };
    tick();
    const id = window.setInterval(tick, 250);
    const onVis = () => {
      if (document.visibilityState === 'visible') tick();
    };
    document.addEventListener('visibilitychange', onVis);
    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [timerRunning]);

  const commit = (next: MeetingCostInput) => {
    const evaluation = evaluateMeetingCost(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const evaluation = evaluateMeetingCost(fresh);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
    setCopied(false);
    setShared(false);
    setTimerRunning(false);
    setElapsedSec(0);
    startedAtRef.current = null;
    accumulatedRef.current = 0;
  };

  const handleClear = () => {
    const blank = createBlankInput();
    setInput(blank);
    setErrors({});
    setResult(null);
    setCopied(false);
    setShared(false);
  };

  const startTimer = () => {
    if (timerRunning) return;
    startedAtRef.current = performance.now();
    setTimerRunning(true);
  };

  const pauseTimer = () => {
    if (!timerRunning || startedAtRef.current == null) return;
    accumulatedRef.current +=
      (performance.now() - startedAtRef.current) / 1000;
    startedAtRef.current = null;
    setTimerRunning(false);
    setElapsedSec(accumulatedRef.current);
  };

  const resetTimer = () => {
    setTimerRunning(false);
    startedAtRef.current = null;
    accumulatedRef.current = 0;
    setElapsedSec(0);
  };

  const dirty = !inputsEqual(input, baseline);
  const shareable = result != null;
  const summary = shareable
    ? formatResultSummary(
        result!,
        typeof window !== 'undefined'
          ? window.location.href
          : '/tools/' + metadata.slug
      )
    : '';

  const handleCopy = async () => {
    if (!summary) return;
    if (await copyTextToClipboard(summary)) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const combinedRate = result?.combinedHourlyRate ?? 0;
  const liveCost =
    combinedRate > 0 && elapsedSec > 0
      ? liveLaborCost(combinedRate, elapsedSec)
      : 0;

  return (
    <section
      aria-label={`${metadata.title} calculator panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed
          ? 'shadow-sm'
          : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">
            Meeting Cost Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Salaries, duration, prep &amp; expenses
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <MeetingCostForm input={input} errors={errors} onChange={commit} />
        <MeetingCostResults result={result} />

        <div className="rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4">
          <h3 className="text-sm font-semibold text-accent">
            Live meeting cost timer
          </h3>
          <p className="mt-1 text-xs text-muted-foreground">
            Accrues labor cost only from the combined hourly rate above. Does
            not continue after the page is closed.
          </p>
          <p className="mt-3 text-2xl font-semibold tabular-nums text-accent">
            {formatElapsed(elapsedSec)}
          </p>
          <p className="mt-1 text-sm tabular-nums text-accent">
            Labor so far:{' '}
            {result
              ? formatCurrencyValue(liveCost, result.currency)
              : roundN(liveCost, 2)}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button
              type="button"
              variant="outline"
              className="h-10"
              onClick={startTimer}
              disabled={timerRunning || !result}
            >
              Start
            </Button>
            <Button
              type="button"
              variant="outline"
              className="h-10"
              onClick={pauseTimer}
              disabled={!timerRunning}
            >
              Pause
            </Button>
            <Button
              type="button"
              variant="outline"
              className="h-10"
              onClick={() => {
                if (timerRunning) {
                  pauseTimer();
                  startTimer();
                } else if (accumulatedRef.current > 0) {
                  startTimer();
                }
              }}
              disabled={timerRunning || accumulatedRef.current <= 0}
            >
              Resume
            </Button>
            <Button
              type="button"
              variant="outline"
              className="h-10"
              onClick={resetTimer}
            >
              Reset
            </Button>
          </div>
        </div>

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
          shareTitle={metadata.title}
          shareText={metadata.title}
          copyText={summary}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={!dirty && !result}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
