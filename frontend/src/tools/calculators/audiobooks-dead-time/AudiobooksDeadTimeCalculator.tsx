'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { AudiobooksDeadTimeForm } from './AudiobooksDeadTimeForm';
import { AudiobooksDeadTimeResults } from './AudiobooksDeadTimeResults';
import {
  createBlankInput,
  createEmptyInput,
  type AudiobooksDeadTimeFieldErrors,
  type AudiobooksDeadTimeInput,
  type AudiobooksDeadTimeResult,
} from './types';
import { evaluateAudiobooksDeadTime } from './validation';

function inputsEqual(
  a: AudiobooksDeadTimeInput,
  b: AudiobooksDeadTimeInput
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function AudiobooksDeadTimeCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateAudiobooksDeadTime(initial);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<AudiobooksDeadTimeFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<AudiobooksDeadTimeResult | null>(
    () => initialEval.result
  );
  const [shared, setShared] = React.useState(false);

  const commit = (next: AudiobooksDeadTimeInput) => {
    const evaluation = evaluateAudiobooksDeadTime(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    // Reset defaults per spec: activities 0 — use blank-like zeroed defaults
    const defaults: AudiobooksDeadTimeInput = {
      ...fresh,
      traveling: '0',
      householdChores: '0',
      exercising: '0',
      otherTime: '0',
      listeningDaysPerWeek: '7',
      fieldOfInterest: 'self-development',
      audiobookLength: '10',
      audiobookLengthUnit: 'hours',
      efficiencyPreset: 'well-concentrated',
      playbackPreset: '1',
    };
    setInput(defaults);
    setBaseline(defaults);
    const evaluation = evaluateAudiobooksDeadTime(defaults);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
    setShared(false);
  };

  const handleClear = () => {
    const blank = createBlankInput();
    setInput(blank);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const shareable = result != null;
  const summary = shareable
    ? formatResultSummary(
        result,
        typeof window !== 'undefined'
          ? window.location.href
          : '/tools/' + metadata.slug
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
            Audiobooks Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Reclaim dead time · efficiency · playback
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <AudiobooksDeadTimeForm
          input={input}
          errors={errors}
          onChange={commit}
        />
        <AudiobooksDeadTimeResults result={result} />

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
