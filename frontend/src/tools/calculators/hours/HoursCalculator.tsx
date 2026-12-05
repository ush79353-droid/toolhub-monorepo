'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import {
  formatResultSummary,
  minutesToParts,
} from './calculation';
import { HoursForm } from './HoursForm';
import { HoursResults } from './HoursResults';
import {
  DISCLAIMER,
  MODEL_NOTE,
  createBlankInput,
  createEmptyInput,
  type HoursFieldErrors,
  type HoursInput,
  type HoursResult,
} from './types';
import { evaluateHours } from './validation';

function inputsEqual(a: HoursInput, b: HoursInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

function formatElapsed(totalSec: number): string {
  const t = Math.max(0, Math.floor(totalSec));
  const h = Math.floor(t / 3600);
  const m = Math.floor((t % 3600) / 60);
  const s = t % 60;
  return `${h}h ${String(m).padStart(2, '0')}m ${String(s).padStart(2, '0')}s`;
}

export function HoursCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateHours(initial);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<HoursFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<HoursResult | null>(
    () => initialEval.result
  );

  const [timerRunning, setTimerRunning] = React.useState(false);
  const [elapsedSec, setElapsedSec] = React.useState(0);
  const startedAtRef = React.useRef<number | null>(null);
  const accumulatedRef = React.useRef(0);

  React.useEffect(() => {
    if (!timerRunning) return;
    const tick = () => {
      if (startedAtRef.current == null) return;
      setElapsedSec(
        accumulatedRef.current + (performance.now() - startedAtRef.current) / 1000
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

  const commit = (next: HoursInput) => {
    const evaluation = evaluateHours(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const evaluation = evaluateHours(fresh);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
    setTimerRunning(false);
    setElapsedSec(0);
    startedAtRef.current = null;
    accumulatedRef.current = 0;
  };

  const handleClear = () => {
    const blank = createBlankInput();
    blank.mode = input.mode;
    setInput(blank);
    setBaseline(blank);
    const evaluation = evaluateHours(blank);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
    setTimerRunning(false);
    setElapsedSec(0);
    startedAtRef.current = null;
    accumulatedRef.current = 0;
  };

  const onTimerStart = () => {
    if (timerRunning) return;
    startedAtRef.current = performance.now();
    setTimerRunning(true);
  };

  const onTimerPause = () => {
    if (!timerRunning || startedAtRef.current == null) return;
    accumulatedRef.current +=
      (performance.now() - startedAtRef.current) / 1000;
    startedAtRef.current = null;
    setTimerRunning(false);
    setElapsedSec(accumulatedRef.current);
  };

  const onTimerReset = () => {
    setTimerRunning(false);
    setElapsedSec(0);
    startedAtRef.current = null;
    accumulatedRef.current = 0;
  };

  const dirty = !inputsEqual(input, baseline) || elapsedSec > 0;
  const timerLabel = formatElapsed(elapsedSec);
  const timerResultForShare: HoursResult | null =
    input.mode === 'timer' && elapsedSec > 0
      ? {
          mode: 'timer',
          primaryLabel: timerLabel,
          secondaryLines: [
            `Elapsed minutes: ${minutesToParts(Math.floor(elapsedSec / 60)).label}`,
          ],
          modelNote: MODEL_NOTE,
          disclaimer: DISCLAIMER,
        }
      : null;

  const shareResult = input.mode === 'timer' ? timerResultForShare : result;
  const summary =
    shareResult != null
      ? formatResultSummary(
          shareResult,
          typeof window !== 'undefined'
            ? window.location.href
            : `/tools/${metadata.slug}`
        )
      : '';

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
          <h2 className="text-[15px] font-semibold text-accent">Hours</h2>
          <p className="text-xs font-normal text-muted-foreground">
            Add · convert · between · weekly · timer
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <HoursForm
          input={input}
          errors={errors}
          onChange={commit}
          timerElapsedLabel={timerLabel}
          timerRunning={timerRunning}
          onTimerStart={onTimerStart}
          onTimerPause={onTimerPause}
          onTimerReset={onTimerReset}
        />
        <HoursResults
          result={result}
          modeIsTimer={input.mode === 'timer'}
          timerLabel={timerLabel}
        />

        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={
            typeof window !== 'undefined'
              ? window.location.href
              : `/tools/${metadata.slug}`
          }
          shareTitle={metadata.title}
          shareText={summary || metadata.title}
          copyText={summary}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={!dirty && !result && elapsedSec === 0}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
