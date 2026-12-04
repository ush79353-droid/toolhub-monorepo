'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { PlaybackSpeedForm } from './PlaybackSpeedForm';
import {
  createBlankInput,
  createEmptyInput,
  type PlaybackSpeedFieldErrors,
  type PlaybackSpeedInput,
  type PlaybackSpeedResult,
} from './types';
import { evaluatePlaybackSpeed } from './validation';

function inputsEqual(a: PlaybackSpeedInput, b: PlaybackSpeedInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

function hasAnyDuration(input: PlaybackSpeedInput): boolean {
  return (
    input.hours.trim() !== '' ||
    input.minutes.trim() !== '' ||
    input.seconds.trim() !== ''
  );
}

export function PlaybackSpeedCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluatePlaybackSpeed(initial);

  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<PlaybackSpeedFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<PlaybackSpeedResult | null>(
    () => initialEval.result
  );

  const commit = (next: PlaybackSpeedInput) => {
    const evaluation = evaluatePlaybackSpeed(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setBaseline(fresh);
    commit(fresh);
  };

  const handleClear = () => {
    const blank = createBlankInput();
    setBaseline(blank);
    commit(blank);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary =
    result != null ? formatResultSummary(result, pageUrl) : '';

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
            Playback Speed Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            New duration · time saved
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <PlaybackSpeedForm
          input={input}
          errors={errors}
          result={result}
          onChange={commit}
        />
        {!result && hasAnyDuration(input) ? (
          <p className="text-sm text-muted-foreground" role="status">
            Fix validation errors to see listening time.
          </p>
        ) : null}
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText={summary || metadata.title}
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
