'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { shareResultText } from './calculation';
import { NationalInsuranceForm } from './NationalInsuranceForm';
import { NationalInsuranceResults } from './NationalInsuranceResults';
import {
  createDefaultInput,
  createEmptyInput,
  createExampleInput,
  type NationalInsuranceFieldErrors,
  type NationalInsuranceInput,
  type NationalInsuranceResult,
} from './types';
import { validateNationalInsuranceInput } from './validation';

function inputsEqual(
  a: NationalInsuranceInput,
  b: NationalInsuranceInput
): boolean {
  return (
    a.employmentIncome === b.employmentIncome &&
    a.selfEmploymentIncome === b.selfEmploymentIncome &&
    a.taxYear === b.taxYear
  );
}

export function NationalInsuranceCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<NationalInsuranceInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<NationalInsuranceInput>(
    () => defaults
  );
  const [errors, setErrors] = React.useState<NationalInsuranceFieldErrors>({});
  const [result, setResult] = React.useState<NationalInsuranceResult | null>(
    null
  );
  const [incomeOpen, setIncomeOpen] = React.useState(true);
  const [shared, setShared] = React.useState(false);

  const apply = (next: NationalInsuranceInput) => {
    const validation = validateNationalInsuranceInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(null);
    setIncomeOpen(true);
    setShared(false);
  };

  const handleClear = () => {
    const empty = createEmptyInput(input.taxYear);
    setInput(empty);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const handleLoadExample = () => {
    apply(createExampleInput());
  };

  const dirty = !inputsEqual(input, baseline);
  const url =
    typeof window !== 'undefined'
      ? window.location.href
      : '/tools/' + metadata.slug;
  const summary = result
    ? shareResultText(result, metadata.title, url)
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
            UK Class 1 (employee) and Class 4 National Insurance estimate.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <NationalInsuranceForm
          input={input}
          errors={errors}
          result={result}
          incomeOpen={incomeOpen}
          onToggleIncome={() => setIncomeOpen((o) => !o)}
          onChange={apply}
          onLoadExample={handleLoadExample}
        />

        <NationalInsuranceResults result={result} />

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
