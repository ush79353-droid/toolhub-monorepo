'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { FuelConsumptionForm } from './FuelConsumptionForm';
import {
  createBlankInput,
  createEmptyInput,
  type FuelConsumptionFieldErrors,
  type FuelConsumptionInput,
  type FuelConsumptionResult,
} from './types';
import { evaluateFuelConsumption } from './validation';

function inputsEqual(a: FuelConsumptionInput, b: FuelConsumptionInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function FuelConsumptionCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateFuelConsumption(initial);

  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(
    () => initialEval.syncedInput
  );
  const [errors, setErrors] = React.useState<FuelConsumptionFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<FuelConsumptionResult | null>(
    () => initialEval.result
  );

  const commit = (next: FuelConsumptionInput) => {
    const evaluation = evaluateFuelConsumption(next);
    setInput(evaluation.syncedInput);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    const evaluation = evaluateFuelConsumption(fresh);
    setInput(evaluation.syncedInput);
    setBaseline(evaluation.syncedInput);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleClear = () => {
    const blank = createBlankInput();
    const evaluation = evaluateFuelConsumption(blank);
    setInput(evaluation.syncedInput);
    setBaseline(blank);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary =
    result != null ? formatResultSummary(input, result, pageUrl) : '';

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
            Fuel Consumption Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            L/100 km · km/L · US &amp; Imperial mpg · trip cost
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <FuelConsumptionForm
          input={input}
          errors={errors}
          result={result}
          onChange={commit}
        />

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
