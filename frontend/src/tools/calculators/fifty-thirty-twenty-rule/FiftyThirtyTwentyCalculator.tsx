'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { shareBudgetText } from './calculation';
import { FiftyThirtyTwentyForm } from './FiftyThirtyTwentyForm';
import {
  createDefaultInput,
  createExampleInput,
  type BudgetView,
  type FiftyThirtyTwentyFieldErrors,
  type FiftyThirtyTwentyInput,
  type FiftyThirtyTwentyResult,
} from './types';
import { validateFiftyThirtyTwentyInput } from './validation';

export function FiftyThirtyTwentyCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [input, setInput] = React.useState<FiftyThirtyTwentyInput>(() => createDefaultInput());
  const [errors, setErrors] = React.useState<FiftyThirtyTwentyFieldErrors>({});
  const [result, setResult] = React.useState<FiftyThirtyTwentyResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const handleCalculate = () => {
    const validation = validateFiftyThirtyTwentyInput(input);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleClear = () => {
    setInput({
      ...createDefaultInput(),
      currency: input.currency,
    });
    setErrors({});
    setResult(null);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    setInput(fresh);
    setErrors({});
    setResult(null);
  };

  const handleChange = (next: FiftyThirtyTwentyInput) => {
    const primaryChanged =
      next.monthlyAfterTaxIncome !== input.monthlyAfterTaxIncome ||
      next.currency !== input.currency;

    setInput(next);

    if (primaryChanged) {
      setResult(null);
    }
  };

  const handleBudgetViewChange = (view: BudgetView) => {
    setInput({ ...input, budgetView: view });
  };

  const summary = result ? shareBudgetText(result) : '';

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
            50% needs · 30% wants · 20% savings
          </p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <FiftyThirtyTwentyForm
          input={input}
          errors={errors}
          result={result}
          onChange={handleChange}
          onCalculate={handleCalculate}
          onClear={handleClear}
          onReload={handleReload}
          onLoadExample={() => {
            const next = createExampleInput();
            setInput(next);
            const validation = validateFiftyThirtyTwentyInput(next);
            setErrors(validation.errors);
            setResult(validation.isValid ? validation.result : null);
          }}
          onBudgetViewChange={handleBudgetViewChange}
        />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
          shareTitle={metadata.title}
          shareText={metadata.title}
          copyText={summary}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={false}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
