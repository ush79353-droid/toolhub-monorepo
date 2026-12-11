'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { PeriodForm } from './PeriodForm';
import {
  createEmptyInput,
  inputsEqual,
  type PeriodFieldErrors,
  type PeriodInput,
  type PeriodResult,
} from './types';
import { formatResultSummary } from './calculation';
import { validatePeriodInput } from './validation';

export function PeriodCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const [baseline, setBaseline] = React.useState<PeriodInput>(() => initial);
  const [input, setInput] = React.useState<PeriodInput>(() => initial);
  const [errors, setErrors] = React.useState<PeriodFieldErrors>({});
  const [result, setResult] = React.useState<PeriodResult | null>(null);
  const [detailsOpen, setDetailsOpen] = React.useState(true);

  const apply = (next: PeriodInput) => {
    const validation = validatePeriodInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(null);
    setDetailsOpen(true);
  };

  const handleClear = () => {
    setInput(createEmptyInput());
    setErrors({});
    setResult(null);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;

  const summary = React.useMemo(
    () => formatResultSummary(metadata.title, input, result, pageUrl),
    [metadata.title, input, result, pageUrl],
  );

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
            Educational period, fertile window, and ovulation forecast.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <PeriodForm
          input={input}
          errors={errors}
          result={result}
          detailsOpen={detailsOpen}
          onDetailsOpenChange={setDetailsOpen}
          onChange={apply}
        />

        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          copyText={summary}
          shareText={summary}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={!dirty && !result}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
