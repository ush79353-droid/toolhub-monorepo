'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import {
  CURRENCY_DENOMINATION_NOTE,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import { moneyAmountToInputString } from '@/tools/shared/money-value';
import { formatPercent, shareResultText } from './calculation';
import {
  createDefaultInput,
  createExampleAInput,
  type CombinedRatioFieldErrors,
  type CombinedRatioInput,
  type CombinedRatioResult,
} from './types';
import { validateCombinedRatioInput } from './validation';
import { CombinedRatioForm } from './CombinedRatioForm';

function syncDerivedFields(
  input: CombinedRatioInput,
  result: CombinedRatioResult,
): CombinedRatioInput {
  const next: CombinedRatioInput = { ...input };
  if (input.driver !== 'claimLoss') {
    next.claimLoss = moneyAmountToInputString(result.claimLoss);
  }
  if (input.driver !== 'lossAdjustments') {
    next.lossAdjustments = moneyAmountToInputString(result.lossAdjustments);
  }
  if (input.driver !== 'lossExpense') {
    next.lossExpense = moneyAmountToInputString(result.lossExpense);
  }
  if (input.driver !== 'premiums') {
    next.premiums = moneyAmountToInputString(result.premiums);
  }
  if (input.driver !== 'underwritingExpense') {
    next.underwritingExpense = moneyAmountToInputString(result.underwritingExpense);
  }
  if (input.driver !== 'combinedRatio') {
    next.combinedRatio = formatPercent(result.combinedRatio);
  }
  return next;
}

export function CombinedRatioCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [input, setInput] = React.useState<CombinedRatioInput>(() => defaults);
  const [errors, setErrors] = React.useState<CombinedRatioFieldErrors>({});
  const [result, setResult] = React.useState<CombinedRatioResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: CombinedRatioInput) => {
    const validation = validateCombinedRatioInput(next);
    setErrors(validation.errors);
    if (validation.isValid && validation.result) {
      setInput(syncDerivedFields(next, validation.result));
      setResult(validation.result);
    } else {
      setInput(next);
      setResult(null);
    }
  };

  const handleCurrencyChange = (currency: SupportedCurrency) => {
    if (currency === input.currency) return;
    apply({ ...input, currency });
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
      claimLoss: '',
      lossAdjustments: '',
      lossExpense: '',
      premiums: '',
      underwritingExpense: '',
      combinedRatio: '',
      driver: 'claimLoss',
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
            Insurance combined ratio · {CURRENCY_DENOMINATION_NOTE}
          </p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <CombinedRatioForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
          onLoadExample={() => apply(createExampleAInput())}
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
