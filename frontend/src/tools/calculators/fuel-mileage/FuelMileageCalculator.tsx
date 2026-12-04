'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { FuelMileageForm } from './FuelMileageForm';
import {
  createBlankInput,
  createEmptyInput,
  type FuelMileageFieldErrors,
  type FuelMileageInput,
  type FuelMileageResult,
} from './types';
import { evaluateFuelMileage } from './validation';

function inputsEqual(a: FuelMileageInput, b: FuelMileageInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function FuelMileageCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateFuelMileage(initial);

  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<FuelMileageFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<FuelMileageResult | null>(
    () => initialEval.result
  );

  const commit = (next: FuelMileageInput) => {
    const evaluation = evaluateFuelMileage(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    const evaluation = evaluateFuelMileage(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleClear = () => {
    const blank = createBlankInput();
    const evaluation = evaluateFuelMileage(blank);
    setInput(blank);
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
            Fuel Mileage Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Distance ÷ fuel → mileage · cost &amp; consumption
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <FuelMileageForm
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
