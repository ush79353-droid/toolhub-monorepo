'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { PregnancyForm } from './PregnancyForm';
import { PregnancyResults } from './PregnancyResults';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type PregnancyFieldErrors,
  type PregnancyInput,
  type PregnancyResult,
} from './types';
import { validatePregnancyInput } from './validation';

export function PregnancyCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const [baseline, setBaseline] = React.useState<PregnancyInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<PregnancyInput>(() => initial);
  const [errors, setErrors] = React.useState<PregnancyFieldErrors>({});
  const [result, setResult] = React.useState<PregnancyResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const handleChange = (next: PregnancyInput) => {
    setInput(next);
    setErrors({});
  };

  const handleCalculate = () => {
    const validation = validatePregnancyInput(input);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const handleClear = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;

  // Privacy: share page URL only — never entered dates.
  const summary = [
    metadata.title,
    '',
    'Educational pregnancy dating on Omega Calculators.',
    pageUrl,
  ].join('\n');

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
          <h2 className="text-[15px] font-semibold text-accent">Calculator</h2>
          <p className="text-xs font-normal text-muted-foreground">
            ACOG-style educational pregnancy dating and schedule.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <PregnancyForm
          input={input}
          errors={errors}
          onChange={handleChange}
          onCalculate={handleCalculate}
        />

        <PregnancyResults result={result} />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText="Pregnancy Calculator | Omega Calculators"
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
