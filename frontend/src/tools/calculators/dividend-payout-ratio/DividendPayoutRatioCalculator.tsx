'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { convertCurrency } from '@/tools/shared/convert-currency';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import {
  CURRENCY_CONVERSION_UNAVAILABLE_NOTE,
  isCurrencyRateUsable,
} from '@/tools/shared/currency-rates';
import {
  useCurrencyRates,
  useCurrencyRatesStatus,
} from '@/tools/shared/CurrencyRatesProvider';
import {
  moneyAmountToInputString,
  parseMoneyInput,
} from '@/tools/shared/money-value';
import { DividendPayoutRatioForm } from './DividendPayoutRatioForm';
import {
  createDefaultInput,
  type DividendPayoutRatioFieldErrors,
  type DividendPayoutRatioInput,
  type DividendPayoutRatioResult,
} from './types';
import { validateDividendPayoutRatioInput } from './validation';

const FX_NOTE =
  'Total dividends, net income, DPS, and diluted EPS each have their own currency. Each pair is normalized into one currency before the ratio. Payout percentages are never FX-converted. Missing rates block conversion; stale rates warn but still convert.';

function inputsEqual(
  a: DividendPayoutRatioInput,
  b: DividendPayoutRatioInput
): boolean {
  return (
    a.totalDividends === b.totalDividends &&
    a.totalDividendsCurrency === b.totalDividendsCurrency &&
    a.netIncome === b.netIncome &&
    a.netIncomeCurrency === b.netIncomeCurrency &&
    a.declaredDps === b.declaredDps &&
    a.declaredDpsCurrency === b.declaredDpsCurrency &&
    a.dilutedEps === b.dilutedEps &&
    a.dilutedEpsCurrency === b.dilutedEpsCurrency &&
    a.perShareOpen === b.perShareOpen &&
    a.dilutedEpsOpen === b.dilutedEpsOpen
  );
}

export function DividendPayoutRatioCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<DividendPayoutRatioInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<DividendPayoutRatioInput>(() => defaults);
  const [errors, setErrors] = React.useState<DividendPayoutRatioFieldErrors>({});
  const [result, setResult] = React.useState<DividendPayoutRatioResult | null>(
    null
  );
  const [conversionError, setConversionError] = React.useState<string | null>(
    null
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: DividendPayoutRatioInput) => {
    setConversionError(null);
    const validation = validateDividendPayoutRatioInput(next, rates);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const canConvertPair = (from: SupportedCurrency, to: SupportedCurrency) => {
    if (from === to) return true;
    return (
      rates.available &&
      isCurrencyRateUsable(rates.rates, from) &&
      isCurrencyRateUsable(rates.rates, to)
    );
  };

  const convertFieldAmount = (
    raw: string,
    from: SupportedCurrency,
    to: SupportedCurrency
  ): { ok: true; text: string } | { ok: false } => {
    if (from === to) return { ok: true, text: raw };
    const amount = parseMoneyInput(raw);
    if (!Number.isFinite(amount)) return { ok: true, text: raw };
    if (!canConvertPair(from, to)) return { ok: false };
    const converted = convertCurrency({
      amount,
      from,
      to,
      rates: rates.rates,
    });
    if (!converted.ok) return { ok: false };
    return { ok: true, text: moneyAmountToInputString(converted.amount) };
  };

  const handleMoneyCurrencyChange = (
    amountKey:
      | 'totalDividends'
      | 'netIncome'
      | 'declaredDps'
      | 'dilutedEps',
    currencyKey:
      | 'totalDividendsCurrency'
      | 'netIncomeCurrency'
      | 'declaredDpsCurrency'
      | 'dilutedEpsCurrency',
    next: SupportedCurrency
  ) => {
    const from = input[currencyKey];
    if (next === from) return;
    const converted = convertFieldAmount(input[amountKey], from, next);
    if (!converted.ok) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({
      ...input,
      [currencyKey]: next,
      [amountKey]: converted.text,
    });
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateDividendPayoutRatioInput(fresh, rates);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setConversionError(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const currencyNote = ratesStatus.available
    ? FX_NOTE
    : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;

  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        input.totalDividends.trim()
          ? `Total dividends: ${getCurrencySymbol(input.totalDividendsCurrency)}${input.totalDividends} ${input.totalDividendsCurrency}`
          : null,
        input.netIncome.trim()
          ? `Net income: ${getCurrencySymbol(input.netIncomeCurrency)}${input.netIncome} ${input.netIncomeCurrency}`
          : null,
        result.formattedPayoutRatioPercent !== null
          ? `Dividend payout ratio: ${result.formattedPayoutRatioPercent}%`
          : null,
        input.declaredDps.trim()
          ? `Declared DPS: ${getCurrencySymbol(input.declaredDpsCurrency)}${input.declaredDps} ${input.declaredDpsCurrency}`
          : null,
        input.dilutedEps.trim()
          ? `Diluted EPS: ${getCurrencySymbol(input.dilutedEpsCurrency)}${input.dilutedEps} ${input.dilutedEpsCurrency}`
          : null,
        result.formattedPayoutPerSharePercent !== null
          ? `Payout per share: ${result.formattedPayoutPerSharePercent}%`
          : null,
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
          <p className="text-xs font-normal text-muted-foreground">
            {currencyNote}
          </p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <DividendPayoutRatioForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onTotalDividendsCurrencyChange={(next) =>
            handleMoneyCurrencyChange(
              'totalDividends',
              'totalDividendsCurrency',
              next
            )
          }
          onNetIncomeCurrencyChange={(next) =>
            handleMoneyCurrencyChange('netIncome', 'netIncomeCurrency', next)
          }
          onDeclaredDpsCurrencyChange={(next) =>
            handleMoneyCurrencyChange('declaredDps', 'declaredDpsCurrency', next)
          }
          onDilutedEpsCurrencyChange={(next) =>
            handleMoneyCurrencyChange('dilutedEps', 'dilutedEpsCurrency', next)
          }
          conversionError={conversionError}
          ratesWarning={ratesStatus.warning}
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
