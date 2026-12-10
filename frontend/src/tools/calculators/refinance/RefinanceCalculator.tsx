'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { RefinanceForm } from './RefinanceForm';
import { formatResultSummary } from './calculation';
import {
  createDefaultInput,
  type RefinanceFieldErrors,
  type RefinanceInput,
  type RefinanceResult,
} from './types';
import { validateRefinanceInput } from './validation';

function inputsEqual(a: RefinanceInput, b: RefinanceInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function RefinanceCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline] = React.useState<RefinanceInput>(() => defaults);
  const [input, setInput] = React.useState<RefinanceInput>(() => defaults);
  const [errors, setErrors] = React.useState<RefinanceFieldErrors>({});
  const [result, setResult] = React.useState<RefinanceResult | null>(null);

  const dirty = !inputsEqual(input, baseline);

  const handleCalculate = () => {
    const validation = validateRefinanceInput(input);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleClear = () => {
    const fresh = createDefaultInput();
    setInput(fresh);
    setErrors({});
    setResult(null);
  };

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary = result
    ? formatResultSummary(metadata.title, input, result, pageUrl)
    : '';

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
            Fixed USD. Click Calculate after editing values.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <RefinanceForm
          input={input}
          errors={errors}
          result={result}
          onChange={(next) => {
            setInput(next);
            setResult(null);
          }}
        />

        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            className="h-11 min-w-[8.5rem] rounded-xl bg-primary px-5 text-sm font-semibold text-white hover:bg-[hsl(var(--primary-hover))]"
            onClick={handleCalculate}
          >
            Calculate
          </Button>
        </div>

        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText={summary}
          copyText={summary}
          onReload={handleClear}
          onClear={handleClear}
          clearDisabled={!dirty}
        />
      </div>
    </section>
  );
}