'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { SiderealTimeForm } from './SiderealTimeForm';
import { SiderealTimeResults } from './SiderealTimeResults';
import {
  createBlankInput,
  createEmptyInput,
  type SiderealTimeFieldErrors,
  type SiderealTimeInput,
  type SiderealTimeResult,
} from './types';
import { evaluateSiderealTime } from './validation';

function inputsEqual(a: SiderealTimeInput, b: SiderealTimeInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function SiderealTimeCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateSiderealTime(initial);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<SiderealTimeFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<SiderealTimeResult | null>(
    () => initialEval.result
  );

  const commit = (next: SiderealTimeInput) => {
    const evaluation = evaluateSiderealTime(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const evaluation = evaluateSiderealTime(fresh);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleClear = () => {
    const blank = createBlankInput();
    setInput(blank);
    setBaseline(blank);
    const evaluation = evaluateSiderealTime(blank);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const dirty = !inputsEqual(input, baseline);
  const hasPartialInput =
    input.date.trim() !== '' ||
    input.time.trim() !== '' ||
    input.longitude.trim() !== '';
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
          <h2 className="text-[15px] font-semibold text-accent">
            Sidereal Time Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            GMST · LMST · GAST
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <SiderealTimeForm input={input} errors={errors} onChange={commit} />
        <SiderealTimeResults
          result={result}
          hasPartialInput={hasPartialInput}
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
          clearDisabled={!dirty && !result}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
