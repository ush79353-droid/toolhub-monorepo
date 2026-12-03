'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { MoonPhaseForm } from './MoonPhaseForm';
import { MoonPhaseResults } from './MoonPhaseResults';
import {
  createBlankInput,
  createEmptyInput,
  type MoonPhaseFieldErrors,
  type MoonPhaseInput,
  type MoonPhaseResult,
} from './types';
import { evaluateMoonPhase } from './validation';

function inputsEqual(a: MoonPhaseInput, b: MoonPhaseInput): boolean {
  return (
    a.date === b.date &&
    a.displayMore === b.displayMore &&
    a.eventFocus === b.eventFocus &&
    a.settingsOpen === b.settingsOpen
  );
}

export function MoonPhaseCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateMoonPhase(initial);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<MoonPhaseFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<MoonPhaseResult | null>(
    () => initialEval.result
  );

  const commit = (next: MoonPhaseInput) => {
    const evaluation = evaluateMoonPhase(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const evaluation = evaluateMoonPhase(fresh);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleClear = () => {
    const blank = createBlankInput();
    setInput(blank);
    setBaseline(blank);
    const evaluation = evaluateMoonPhase(blank);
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
            : `/tools/${metadata.slug}`,
          input.displayMore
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
            Moon Phase Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Lunar phase · illumination · next New/Full
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <MoonPhaseForm input={input} errors={errors} onChange={commit} />
        <MoonPhaseResults
          result={result}
          displayMore={input.displayMore}
          hasDate={input.date.trim() !== ''}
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
