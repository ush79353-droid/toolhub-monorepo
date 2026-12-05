'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import {
  formatResultSummary,
  syncConvertFields,
  totalSecondsFromLastEdited,
} from './calculation';
import { MinuteForm } from './MinuteForm';
import { MinuteResults } from './MinuteResults';
import {
  createBlankInput,
  createEmptyInput,
  type MinuteFieldErrors,
  type MinuteInput,
  type MinuteResult,
} from './types';
import { evaluateMinute } from './validation';

function inputsEqual(a: MinuteInput, b: MinuteInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

function withSyncedConvert(next: MinuteInput): MinuteInput {
  if (next.mode !== 'convert') return next;
  const total = totalSecondsFromLastEdited(next);
  if (total == null || !Number.isFinite(total)) return next;
  return syncConvertFields(next, total, next.lastEdited);
}

export function MinuteCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = withSyncedConvert(createEmptyInput());
  const initialEval = evaluateMinute(initial);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<MinuteFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<MinuteResult | null>(
    () => initialEval.result
  );

  const commit = (raw: MinuteInput) => {
    const next = withSyncedConvert(raw);
    const evaluation = evaluateMinute(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = withSyncedConvert(createEmptyInput());
    setInput(fresh);
    setBaseline(fresh);
    const evaluation = evaluateMinute(fresh);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleClear = () => {
    const blank = createBlankInput();
    blank.mode = input.mode;
    blank.modeOpen = input.modeOpen;
    setInput(blank);
    setBaseline(blank);
    const evaluation = evaluateMinute(blank);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const dirty = !inputsEqual(input, baseline);
  const summary =
    result != null
      ? formatResultSummary(
          result,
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
          <h2 className="text-[15px] font-semibold text-accent">Minutes</h2>
          <p className="text-xs font-normal text-muted-foreground">
            Convert · add durations
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <MinuteForm input={input} errors={errors} onChange={commit} />
        <MinuteResults result={result} />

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
          clearDisabled={!dirty && !result}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
