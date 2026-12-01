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
import { NetDebtForm } from './NetDebtForm';
import {
  createDefaultInput,
  type NetDebtFieldErrors,
  type NetDebtInput,
  type NetDebtResult,
} from './types';
import { validateNetDebtInput } from './validation';

const FX_NOTE =
  'Each money field has its own currency. Amounts normalize into the cash currency before addition. Totals and net debt re-express in their display currencies. Blank lines count as zero.';

function inputsEqual(a: NetDebtInput, b: NetDebtInput): boolean {
  return (Object.keys(a) as Array<keyof NetDebtInput>).every((key) => a[key] === b[key]);
}

export function NetDebtCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const initial = validateNetDebtInput(defaults, rates);
  const [baseline, setBaseline] = React.useState<NetDebtInput>(() => defaults);
  const [input, setInput] = React.useState<NetDebtInput>(() => defaults);
  const [errors, setErrors] = React.useState<NetDebtFieldErrors>(() => initial.errors);
  const [result, setResult] = React.useState<NetDebtResult | null>(() => initial.result);
  const [shared, setShared] = React.useState(false);

  const apply = (next: NetDebtInput) => {
    setInput(next);
    const validation = validateNetDebtInput(next, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateNetDebtInput(fresh, rates);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const currencyNote = ratesStatus.available ? FX_NOTE : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Cash and cash equivalents: ${getCurrencySymbol(input.cashTotalCurrency)}${result.formattedCashTotal}`,
        `Short-term debt: ${getCurrencySymbol(input.shortTermDebtCurrency)}${result.formattedShortTermDebt}`,
        `Long-term debt: ${getCurrencySymbol(input.longTermDebtCurrency)}${result.formattedLongTermDebt}`,
        `Net debt: ${getCurrencySymbol(input.netDebtCurrency)}${result.formattedNetDebt}`,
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
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <NetDebtForm input={input} errors={errors} result={result} onChange={apply} />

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
