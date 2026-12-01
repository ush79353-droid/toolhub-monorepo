'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { shareReconciliationText } from './calculation';
import { BankReconciliationForm } from './BankReconciliationForm';
import {
  createDefaultInput,
  createExampleInput,
  type BankReconciliationFieldErrors,
  type BankReconciliationInput,
  type BankReconciliationResult,
} from './types';
import { validateBankReconciliationInput } from './validation';

export function BankReconciliationCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [input, setInput] = React.useState<BankReconciliationInput>(() =>
    createDefaultInput(),
  );
  const [errors, setErrors] = React.useState<BankReconciliationFieldErrors>({});
  const [result, setResult] = React.useState<BankReconciliationResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const handleCalculate = () => {
    const validation = validateBankReconciliationInput(input);
    setErrors(
      validation.incomplete
        ? {
            ...validation.errors,
            form: 'Enter both cashbook and bank statement balances to calculate.',
          }
        : validation.errors,
    );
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
    setInput(createDefaultInput());
    setErrors({});
    setResult(null);
  };

  const handleChange = (next: BankReconciliationInput) => {
    setInput(next);
    setResult(null);
  };

  const summary = result ? shareReconciliationText(result) : '';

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
            Two-sided cashbook vs bank statement reconciliation
          </p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <BankReconciliationForm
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
            const validation = validateBankReconciliationInput(next);
            setErrors(validation.errors);
            setResult(validation.isValid ? validation.result : null);
          }}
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
