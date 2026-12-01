'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { getCurrencySymbol } from '@/tools/shared/currency';
import { CURRENCY_CONVERSION_UNAVAILABLE_NOTE } from '@/tools/shared/currency-rates';
import {
  useCurrencyRates,
  useCurrencyRatesStatus,
} from '@/tools/shared/CurrencyRatesProvider';
import { SimpleMortgageForm } from './SimpleMortgageForm';
import {
  createDefaultInput,
  type SimpleMortgageFieldErrors,
  type SimpleMortgageInput,
  type SimpleMortgageResult,
} from './types';
import { validateSimpleMortgageInput } from './validation';

const FX_NOTE =
  'Loan amount and monthly payment each have their own currency. Changing loan currency converts the principal; changing payment currency only re-expresses the result. Rate and term are never converted.';

export function SimpleMortgageCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const initial = validateSimpleMortgageInput(defaults, rates);
  const [input, setInput] = React.useState<SimpleMortgageInput>(() => defaults);
  const [errors, setErrors] = React.useState<SimpleMortgageFieldErrors>(
    () => initial.errors
  );
  const [result, setResult] = React.useState<SimpleMortgageResult | null>(
    () => initial.result
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);
  const [canShare, setCanShare] = React.useState(false);

  React.useEffect(() => {
    setCanShare(typeof navigator.share === 'function');
  }, []);

  const apply = (next: SimpleMortgageInput) => {
    setInput(next);
    const validation = validateSimpleMortgageInput(next, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateSimpleMortgageInput(fresh, rates);
    setInput(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
  };

  const currencyNote = ratesStatus.available
    ? FX_NOTE
    : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;

  const loanSymbol = getCurrencySymbol(input.loanCurrency);
  const paymentSymbol = getCurrencySymbol(
    result?.monthlyPaymentCurrency ?? input.monthlyPaymentCurrency
  );
  const termLabel = input.termUnit === 'yrs' ? 'yrs' : 'mos';

  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Loan amount: ${loanSymbol}${input.loanAmount || '0'}`,
        `Yearly interest rate: ${input.annualInterestRatePercent}%`,
        `Loan term: ${input.loanTerm} ${termLabel}`,
        `Monthly payment: ${paymentSymbol}${result.formattedMonthlyPayment}`,
        currencyNote,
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
        <div>
          <h2 className="text-[15px] font-semibold text-accent">Calculator</h2>
          <p className="text-xs font-normal text-muted-foreground">{currencyNote}</p>
        </div>
        {headerActions ? <div className="flex items-center gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <SimpleMortgageForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
        />
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            className="h-9 px-3 text-xs font-medium"
            disabled={!summary}
            onClick={async () => {
              if (!summary) return;
              if (await copyTextToClipboard(summary)) {
                setCopied(true);
                window.setTimeout(() => setCopied(false), 2000);
              }
            }}
          >
            {copied ? 'Copied' : 'Copy results'}
          </Button>
          {canShare ? (
            <Button
              type="button"
              variant="outline"
              className="h-9 px-3 text-xs font-medium"
              disabled={!summary}
              onClick={async () => {
                if (!summary) return;
                try {
                  await navigator.share({ title: metadata.title, text: summary });
                  setShared(true);
                  window.setTimeout(() => setShared(false), 2000);
                } catch {
                  // dismissed
                }
              }}
            >
              {shared ? 'Shared' : 'Share'}
            </Button>
          ) : null}
          <Button
            type="button"
            variant="outline"
            className="h-9 px-3 text-xs font-medium"
            onClick={handleReset}
          >
            Clear
          </Button>
        </div>
            <CalculatorActionsBar mode="feedback-only" toolSlug={metadata.slug} feedbackStorageKey={`tool-feedback:${metadata.slug}`} />
</div>
    </section>
  );
}
