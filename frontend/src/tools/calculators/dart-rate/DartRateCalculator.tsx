'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatDartRate, formatHours, formatIncidents, shareResultText } from './calculation';
import {
  createDefaultInput,
  createExampleInput,
  type DartRateFieldErrors,
  type DartRateInput,
  type DartRateResult,
} from './types';
import { validateDartRateInput } from './validation';
import { DartRateForm } from './DartRateForm';

function syncDerivedFields(input: DartRateInput, result: DartRateResult): DartRateInput {
  const next: DartRateInput = { ...input };
  if (input.driver !== 'incidents') {
    next.incidents = formatIncidents(result.incidents, result.incidentsEstimated);
  }
  if (input.driver !== 'hoursWorked') {
    next.hoursWorked = formatHours(result.hoursWorked);
  }
  if (input.driver !== 'dartRate') {
    next.dartRate = formatDartRate(result.dartRate);
  }
  return next;
}

export function DartRateCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [input, setInput] = React.useState<DartRateInput>(() => createDefaultInput());
  const [errors, setErrors] = React.useState<DartRateFieldErrors>({});
  const [result, setResult] = React.useState<DartRateResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: DartRateInput) => {
    const validation = validateDartRateInput(next);
    setErrors(validation.errors);
    if (validation.isValid && validation.result) {
      setInput(syncDerivedFields(next, validation.result));
      setResult(validation.result);
    } else {
      setInput(next);
      setResult(null);
    }
  };

  const handleReset = () => {
    setInput(createDefaultInput());
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const handleClear = () => {
    setInput({
      ...input,
      incidents: '',
      hoursWorked: '',
      dartRate: '',
      driver: 'incidents',
    });
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const summary = result ? shareResultText(result) : '';

  return (
    <section
      aria-label={`${metadata.title} calculator panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed ? 'shadow-sm' : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">Calculator</h2>
          <p className="text-xs font-normal text-muted-foreground">
            OSHA DART incidence rate · (N × 200,000) / hours
          </p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <DartRateForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onLoadExample={() => apply(createExampleInput())}
          onClear={handleClear}
          onReset={handleReset}
        />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
          shareTitle={metadata.title}
          shareText={metadata.title}
          copyText={summary}
          onReload={handleReset}
          onClear={handleClear}
          clearDisabled={false}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
