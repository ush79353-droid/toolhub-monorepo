'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { shareIncomePercentileText } from './calculation';
import { UsIncomePercentileForm } from './UsIncomePercentileForm';
import {
  createDefaultInput,
  hasIncomePercentileChanges,
  type UsIncomePercentileFieldErrors,
  type UsIncomePercentileInput,
  type UsIncomePercentileResult,
} from './types';
import { validateUsIncomePercentileInput } from './validation';

export function UsIncomePercentileCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [input, setInput] = React.useState<UsIncomePercentileInput>(() =>
    createDefaultInput(),
  );
  const [errors, setErrors] = React.useState<UsIncomePercentileFieldErrors>({});
  const [result, setResult] = React.useState<UsIncomePercentileResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const run = (next: UsIncomePercentileInput) => {
    const validation = validateUsIncomePercentileInput(next);
    setErrors(validation.incomplete ? {} : validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  React.useEffect(() => {
    run(createDefaultInput());
  }, []);

  const handleCalculate = () => {
    const validation = validateUsIncomePercentileInput(input);
    if (validation.incomplete) {
      setErrors({ annualIncome: 'Enter an annual income. Use 0 if there is none.' });
      setResult(null);
      return;
    }
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleClear = () => {
    if (hasIncomePercentileChanges(input)) {
      const ok = window.confirm('Reset income type and income?');
      if (!ok) return;
    }
    const next = createDefaultInput();
    setInput(next);
    run(next);
  };

  const handleReload = () => {
    const next = createDefaultInput();
    setInput(next);
    run(next);
    setShared(false);
  };

  const summary = result ? shareIncomePercentileText(result) : '';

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
            2024 Census CPS individual and household money income
          </p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>
      <div className="space-y-4 p-4 sm:p-5">
        <UsIncomePercentileForm
          input={input}
          errors={errors}
          result={result}
          onChange={(next) => {
            setInput(next);
            run(next);
          }}
          onCalculate={handleCalculate}
          onClear={handleClear}
          onReload={handleReload}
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
