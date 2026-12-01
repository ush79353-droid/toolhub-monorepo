'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { convertCurrency } from '@/tools/shared/convert-currency';
import { formatCurrencyValue, type SupportedCurrency } from '@/tools/shared/currency';
import { CURRENCY_CONVERSION_UNAVAILABLE_NOTE } from '@/tools/shared/currency-rates';
import {
  useCurrencyRates,
  useCurrencyRatesStatus,
} from '@/tools/shared/CurrencyRatesProvider';
import {
  moneyAmountToInputString,
  parseMoneyInput,
} from '@/tools/shared/money-value';
import { SavingsForm } from './SavingsForm';
import { SavingsResults } from './SavingsResults';
import {
  createDefaultDraft,
  type SavingsDraft,
  type SavingsFieldErrors,
  type SavingsResult,
} from './types';
import { validateSavingsDraft } from './validation';

const FX_NOTE =
  'Initial savings and additional deposits each have their own currency. Changing a selector converts that amount using stored rates; mixed currencies are normalized into the initial-savings currency before calculation. Rates, APY, and time periods are never converted.';

function draftsEqual(a: SavingsDraft, b: SavingsDraft): boolean {
  return (
    a.goalMode === b.goalMode &&
    a.knownRate === b.knownRate &&
    a.initialSavings === b.initialSavings &&
    a.initialCurrency === b.initialCurrency &&
    a.ratePercent === b.ratePercent &&
    a.termYears === b.termYears &&
    a.termMonths === b.termMonths &&
    a.compounding === b.compounding &&
    a.adjustInflation === b.adjustInflation &&
    a.inflationPercent === b.inflationPercent &&
    a.depositGrowthPercent === b.depositGrowthPercent &&
    a.depositAmount === b.depositAmount &&
    a.depositCurrency === b.depositCurrency &&
    a.depositFrequency === b.depositFrequency &&
    a.depositTiming === b.depositTiming &&
    a.resultCurrency === b.resultCurrency
  );
}

function summaryText(title: string, draft: SavingsDraft, result: SavingsResult, note: string): string {
  return [
    `${title} | Omega Calculators`,
    `Initial savings: ${draft.initialSavings} ${draft.initialCurrency}`,
    `Rate (${draft.knownRate}): ${draft.ratePercent}%`,
    `Term: ${draft.termYears} yrs, ${draft.termMonths} mos`,
    `Compounding: ${draft.compounding}`,
    `Deposits: ${draft.depositAmount} ${draft.depositCurrency} ${draft.depositFrequency} (${draft.depositTiming})`,
    `APY: ${result.apyPercent.toFixed(4)}%`,
    `Final balance: ${formatCurrencyValue(result.finalBalance, result.resultCurrency)}`,
    `Total deposits: ${formatCurrencyValue(result.totalAdditionalDeposits, result.resultCurrency)}`,
    `Total interest: ${formatCurrencyValue(result.totalInterest, result.resultCurrency)}`,
    note,
  ].join('\n');
}

export function SavingsCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultDraft();
  const [baseline, setBaseline] = React.useState<SavingsDraft>(() => defaults);
  const [draft, setDraft] = React.useState<SavingsDraft>(() => defaults);
  const [errors, setErrors] = React.useState<SavingsFieldErrors>({});
  const [result, setResult] = React.useState<SavingsResult | null>(null);
  const [mainOpen, setMainOpen] = React.useState(true);
  const [depositsOpen, setDepositsOpen] = React.useState(true);
  const [breakdownOpen, setBreakdownOpen] = React.useState(true);
  const [shared, setShared] = React.useState(false);
  const [conversionError, setConversionError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const validation = validateSavingsDraft(defaults, rates);
    setErrors(validation.errors);
    setResult(validation.result);
    // Initial defaults only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const apply = (next: SavingsDraft) => {
    setConversionError(null);
    const validation = validateSavingsDraft(next, rates);
    setDraft(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const convertFieldAmount = (
    raw: string,
    from: SupportedCurrency,
    to: SupportedCurrency
  ): { ok: true; value: string } | { ok: false } => {
    if (from === to) return { ok: true, value: raw };
    if (!rates.available) return { ok: false };
    const amount = parseMoneyInput(raw);
    if (!Number.isFinite(amount)) return { ok: true, value: raw };
    const converted = convertCurrency({
      amount,
      from,
      to,
      rates: rates.rates,
    });
    if (!converted.ok) return { ok: false };
    return { ok: true, value: moneyAmountToInputString(converted.amount) };
  };

  const handleInitialCurrencyChange = (currency: SupportedCurrency) => {
    if (currency === draft.initialCurrency) return;
    const converted = convertFieldAmount(
      draft.initialSavings,
      draft.initialCurrency,
      currency
    );
    if (!converted.ok) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({
      ...draft,
      initialSavings: converted.value,
      initialCurrency: currency,
      resultCurrency: currency,
    });
  };

  const handleDepositCurrencyChange = (currency: SupportedCurrency) => {
    if (currency === draft.depositCurrency) return;
    const converted = convertFieldAmount(
      draft.depositAmount,
      draft.depositCurrency,
      currency
    );
    if (!converted.ok) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({
      ...draft,
      depositAmount: converted.value,
      depositCurrency: currency,
    });
  };

  const handleReset = () => {
    const fresh = createDefaultDraft();
    const validation = validateSavingsDraft(fresh, rates);
    setDraft(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setMainOpen(true);
    setDepositsOpen(true);
    setBreakdownOpen(true);
    setShared(false);
    setConversionError(null);
  };

  const dirty = !draftsEqual(draft, baseline);
  const currencyNote = ratesStatus.available ? FX_NOTE : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;
  const summary = result ? summaryText(metadata.title, draft, result, currencyNote) : '';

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
        {conversionError ? (
          <p className="text-xs text-rose-600" role="alert">
            {conversionError}
          </p>
        ) : null}
        {ratesStatus.warning && !conversionError ? (
          <p className="text-xs text-amber-700">{ratesStatus.warning}</p>
        ) : null}

        <SavingsForm
          draft={draft}
          errors={errors}
          mainOpen={mainOpen}
          depositsOpen={depositsOpen}
          onMainOpen={setMainOpen}
          onDepositsOpen={setDepositsOpen}
          onChange={apply}
          onInitialCurrencyChange={handleInitialCurrencyChange}
          onDepositCurrencyChange={handleDepositCurrencyChange}
          onSubmit={(event) => {
            event.preventDefault();
            apply(draft);
          }}
        />

        {result ? (
          <SavingsResults
            draft={draft}
            result={result}
            breakdownOpen={breakdownOpen}
            onBreakdownOpen={setBreakdownOpen}
          />
        ) : null}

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
