'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol } from '@/tools/shared/currency';
import { CURRENCY_CONVERSION_UNAVAILABLE_NOTE } from '@/tools/shared/currency-rates';
import {
  useCurrencyRates,
  useCurrencyRatesStatus,
} from '@/tools/shared/CurrencyRatesProvider';
import { LotteryAnnuityForm } from './LotteryAnnuityForm';
import {
  createDefaultInput,
  type LotteryAnnuityFieldErrors,
  type LotteryAnnuityInput,
  type LotteryAnnuityResult,
} from './types';
import { validateLotteryAnnuityInput } from './validation';

const FX_NOTE =
  'The prize currency selector converts the entered amount using stored exchange rates. The payout table uses that same currency. Years and percentages are never converted.';

function inputsEqual(a: LotteryAnnuityInput, b: LotteryAnnuityInput): boolean {
  return (
    a.prizeAmount === b.prizeAmount &&
    a.prizeCurrency === b.prizeCurrency &&
    a.years === b.years &&
    a.payoutGrowthPercent === b.payoutGrowthPercent &&
    a.rateOfReturnPercent === b.rateOfReturnPercent &&
    a.taxTreatment === b.taxTreatment &&
    a.customTaxRatePercent === b.customTaxRatePercent
  );
}

export function LotteryAnnuityCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const initial = validateLotteryAnnuityInput(defaults, rates);
  const [baseline, setBaseline] = React.useState<LotteryAnnuityInput>(() => defaults);
  const [input, setInput] = React.useState<LotteryAnnuityInput>(() => defaults);
  const [errors, setErrors] = React.useState<LotteryAnnuityFieldErrors>(
    () => initial.errors
  );
  const [result, setResult] = React.useState<LotteryAnnuityResult | null>(
    () => initial.result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: LotteryAnnuityInput) => {
    setInput(next);
    const validation = validateLotteryAnnuityInput(next, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateLotteryAnnuityInput(fresh, rates);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const currencyNote = ratesStatus.available
    ? FX_NOTE
    : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;
  const firstRow = result?.schedule[0];
  const lastRow = result?.schedule[result.schedule.length - 1];
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Prize: ${getCurrencySymbol(input.prizeCurrency)}${input.prizeAmount}`,
        `Years: ${input.years}`,
        `Payout growth: ${input.payoutGrowthPercent}%`,
        `Rate of return: ${input.rateOfReturnPercent}%`,
        `Tax: ${input.taxTreatment}`,
        firstRow
          ? `Year 1 payout: ${getCurrencySymbol(result.currency)}${firstRow.formattedPayout}`
          : '',
        lastRow
          ? `Total payout: ${getCurrencySymbol(result.currency)}${lastRow.formattedTotalPayout}`
          : '',
        result.tableCaption,
        currencyNote,
      ]
        .filter(Boolean)
        .join('\n')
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
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <LotteryAnnuityForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
        />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
          shareTitle={metadata.title}
          shareText={metadata.title}
          copyText={summary}
          onReload={handleReset}
          onClear={handleReset}
          clearDisabled={!dirty}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
