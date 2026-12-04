'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatClockLabel, formatResultSummary } from './calculation';
import { ElapsedTimeForm } from './ElapsedTimeForm';
import {
  createBlankClockInput,
  createBlankDurationInput,
  createEmptyClockInput,
  createEmptyDurationInput,
  type ClockFieldErrors,
  type ClockFormInput,
  type DurationFieldErrors,
  type DurationFormInput,
  type ElapsedTimeResult,
} from './types';
import { evaluateClock, evaluateDuration } from './validation';

function eq(a: unknown, b: unknown): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function ElapsedTimeCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initialD = createEmptyDurationInput();
  const initialC = createEmptyClockInput();
  const initDe = evaluateDuration(initialD);
  const initCe = evaluateClock(initialC);

  const [dBaseline, setDBaseline] = React.useState(() => initialD);
  const [cBaseline, setCBaseline] = React.useState(() => initialC);
  const [durationInput, setDurationInput] = React.useState(() => initialD);
  const [clockInput, setClockInput] = React.useState(() => initialC);
  const [durationErrors, setDurationErrors] = React.useState<DurationFieldErrors>(
    () => initDe.errors
  );
  const [clockErrors, setClockErrors] = React.useState<ClockFieldErrors>(
    () => initCe.errors
  );
  const [durationResult, setDurationResult] =
    React.useState<ElapsedTimeResult | null>(() => initDe.result);
  const [clockResult, setClockResult] = React.useState<ElapsedTimeResult | null>(
    () => initCe.result
  );

  const commitDuration = (next: DurationFormInput) => {
    const evaluation = evaluateDuration(next);
    setDurationInput(next);
    setDurationErrors(evaluation.errors);
    setDurationResult(evaluation.result);
  };

  const commitClock = (next: ClockFormInput) => {
    const evaluation = evaluateClock(next);
    setClockInput(next);
    setClockErrors(evaluation.errors);
    setClockResult(evaluation.result);
  };

  const handleReload = () => {
    const freshD = createEmptyDurationInput();
    const freshC = createEmptyClockInput();
    setDurationInput(freshD);
    setClockInput(freshC);
    setDBaseline(freshD);
    setCBaseline(freshC);
    const de = evaluateDuration(freshD);
    const ce = evaluateClock(freshC);
    setDurationErrors(de.errors);
    setClockErrors(ce.errors);
    setDurationResult(de.result);
    setClockResult(ce.result);
  };

  const handleClear = () => {
    const blankD = createBlankDurationInput();
    const blankC = createBlankClockInput();
    setDurationInput(blankD);
    setClockInput(blankC);
    setDBaseline(blankD);
    setCBaseline(blankC);
    const de = evaluateDuration(blankD);
    const ce = evaluateClock(blankC);
    setDurationErrors(de.errors);
    setClockErrors(ce.errors);
    setDurationResult(de.result);
    setClockResult(ce.result);
  };

  const dirty =
    !eq(durationInput, dBaseline) || !eq(clockInput, cBaseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;

  const durationLabels = {
    start: `${durationInput.startHours}:${durationInput.startMinutes}:${durationInput.startSeconds}`,
    end: `${durationInput.endHours}:${durationInput.endMinutes}:${durationInput.endSeconds}`,
  };

  const clockLabels = {
    format: clockInput.format,
    start: formatClockLabel(
      Number(clockInput.startHour) || 0,
      Number(clockInput.startMinute) || 0,
      Number(clockInput.startSecond) || 0,
      clockInput.format,
      clockInput.startPeriod
    ),
    end: formatClockLabel(
      Number(clockInput.endHour) || 0,
      Number(clockInput.endMinute) || 0,
      Number(clockInput.endSecond) || 0,
      clockInput.format,
      clockInput.endPeriod
    ),
  };

  const summary =
    durationResult || clockResult
      ? formatResultSummary(
          durationResult,
          clockResult,
          durationLabels,
          clockLabels,
          pageUrl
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
          <h2 className="text-[15px] font-semibold text-accent">
            Elapsed Time Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Duration HMS and clock 12/24 modes with overnight wrap
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <ElapsedTimeForm
          durationInput={durationInput}
          durationErrors={durationErrors}
          durationResult={durationResult}
          clockInput={clockInput}
          clockErrors={clockErrors}
          clockResult={clockResult}
          onDurationChange={commitDuration}
          onClockChange={commitClock}
        />

        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText={summary || metadata.title}
          copyText={summary}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={!dirty && !durationResult && !clockResult}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
