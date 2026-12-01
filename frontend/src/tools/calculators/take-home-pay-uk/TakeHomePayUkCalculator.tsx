'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { TakeHomePayUkForm } from './TakeHomePayUkForm';
import { TakeHomePayUkResults } from './TakeHomePayUkResults';
import {
  createDefaultInput,
  createEmptyInput,
  type TakeHomePayUkFieldErrors,
  type TakeHomePayUkInput,
  type TakeHomePayUkResult,
} from './types';
import { validateTakeHomePayUkInput } from './validation';

function inputsEqual(a: TakeHomePayUkInput, b: TakeHomePayUkInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function TakeHomePayUkCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const [baseline, setBaseline] = React.useState<TakeHomePayUkInput>(
    () => initial
  );
  const [input, setInput] = React.useState<TakeHomePayUkInput>(() => initial);
  const [errors, setErrors] = React.useState<TakeHomePayUkFieldErrors>({});
  const [result, setResult] = React.useState<TakeHomePayUkResult | null>(() =>
    validateTakeHomePayUkInput(initial).result
  );
  const [incomeOpen, setIncomeOpen] = React.useState(true);
  const [shared, setShared] = React.useState(false);

  const apply = (next: TakeHomePayUkInput) => {
    const validation = validateTakeHomePayUkInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validateTakeHomePayUkInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setIncomeOpen(true);
    setShared(false);
  };

  const handleClear = () => {
    setInput(createEmptyInput());
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);

  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        result.summaryMessage,
        `Total income: ${result.formattedTotalIncome}`,
        `Income tax: ${result.formattedIncomeTax}`,
        `NI: ${result.formattedTotalNi}`,
        `Take-home: ${result.formattedTakeHome}`,
        '',
        `Calculator: ${typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}`,
      ].join('\n')
    : '';

  return (
    <section
      aria-label={`${metadata.title} calculator panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed ? 'shadow-sm' : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
    <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
      <h2 className="text-[15px] font-semibold text-accent">Calculator</h2>
      {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
    </div>
      <div className="space-y-4 p-4 sm:p-5">
<TakeHomePayUkForm
        input={input}
        errors={errors}
        result={result}
        incomeOpen={incomeOpen}
        onIncomeOpenChange={setIncomeOpen}
        onChange={apply}
      />

      <TakeHomePayUkResults result={result} />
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
