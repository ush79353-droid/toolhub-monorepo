'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { TimeInBetweenForm } from './TimeInBetweenForm';
import {
  DISCLAIMER,
  GUIDANCE_NOTE,
  MODEL_NOTE,
  createDefaultClockInput,
  createDefaultDurationInput,
  type ClockFieldErrors,
  type ClockFormInput,
  type ClockResult,
  type DurationFieldErrors,
  type DurationFormInput,
  type DurationResult,
} from './types';
import {
  clearClock,
  clearElapsed,
  evaluateClock,
  evaluateElapsed,
  resetClock,
  resetElapsed,
} from './validation';

function eq<T>(a: T, b: T): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function TimeInBetweenCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';

  const d0 = createDefaultDurationInput();
  const c0 = createDefaultClockInput();
  const dEval0 = evaluateElapsed(d0);
  const cEval0 = evaluateClock(c0);

  const [dBaseline, setDBaseline] = React.useState(() => d0);
  const [cBaseline, setCBaseline] = React.useState(() => c0);
  const [durationDraft, setDurationDraft] = React.useState(() => d0);
  const [clockDraft, setClockDraft] = React.useState(() => c0);
  const [durationErrors, setDurationErrors] = React.useState<DurationFieldErrors>(
    () => dEval0.errors,
  );
  const [clockErrors, setClockErrors] = React.useState<ClockFieldErrors>(
    () => cEval0.errors,
  );
  const [durationResult, setDurationResult] = React.useState<DurationResult | null>(
    () => dEval0.result,
  );
  const [clockResult, setClockResult] = React.useState<ClockResult | null>(
    () => cEval0.result,
  );

  const runDuration = (next: DurationFormInput) => {
    const evaluation = evaluateElapsed(next);
    setDurationDraft(next);
    setDurationErrors(evaluation.errors);
    setDurationResult(evaluation.result);
  };

  const runClock = (next: ClockFormInput) => {
    const evaluation = evaluateClock(next);
    setClockDraft(next);
    setClockErrors(evaluation.errors);
    setClockResult(evaluation.result);
  };

  const handleReload = () => {
    const d = resetElapsed();
    const c = resetClock();
    setDBaseline(d);
    setCBaseline(c);
    runDuration(d);
    runClock(c);
  };

  const handleClearAll = () => {
    const d = clearElapsed();
    const c = clearClock();
    setDBaseline(d);
    setCBaseline(c);
    setDurationDraft(d);
    setClockDraft(c);
    setDurationErrors({});
    setClockErrors({});
    setDurationResult(null);
    setClockResult(null);
  };

  const dirty = !eq(durationDraft, dBaseline) || !eq(clockDraft, cBaseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary = [durationResult?.summaryText, clockResult?.summaryText]
    .filter(Boolean)
    .join('\n\n');

  const copy = async (text: string) => {
    try {
      await copyTextToClipboard(text);
    } catch {
      // ignore
    }
  };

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
            Time in Between Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Elapsed HMS + clock duration · independent panels
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>
        <TimeInBetweenForm
          durationInput={durationDraft}
          durationErrors={durationErrors}
          durationResult={durationResult}
          clockInput={clockDraft}
          clockErrors={clockErrors}
          clockResult={clockResult}
          onDurationChange={setDurationDraft}
          onClockChange={setClockDraft}
          onDurationCalculate={() => runDuration(durationDraft)}
          onClockCalculate={() => runClock(clockDraft)}
          onDurationReset={() => {
            const d = resetElapsed();
            setDBaseline(d);
            runDuration(d);
          }}
          onDurationClear={() => {
            const d = clearElapsed();
            setDBaseline(d);
            setDurationDraft(d);
            setDurationErrors({});
            setDurationResult(null);
          }}
          onClockReset={() => {
            const c = resetClock();
            setCBaseline(c);
            runClock(c);
          }}
          onClockClear={() => {
            const c = clearClock();
            setCBaseline(c);
            setClockDraft(c);
            setClockErrors({});
            setClockResult(null);
          }}
          onCopyDuration={() => {
            if (durationResult) void copy(durationResult.copyText);
          }}
          onCopyClock={() => {
            if (clockResult) void copy(clockResult.copyText);
          }}
        />
        {durationResult || clockResult ? (
          <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>
        ) : null}
        <p className="text-xs leading-relaxed text-muted-foreground">
          {DISCLAIMER}
        </p>
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText={summary || metadata.title}
          copyText={summary}
          onReload={handleReload}
          onClear={handleClearAll}
          clearDisabled={!dirty && !durationResult && !clockResult}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
