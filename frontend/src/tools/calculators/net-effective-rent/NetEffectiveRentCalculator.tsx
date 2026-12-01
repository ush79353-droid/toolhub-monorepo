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
import { NetEffectiveRentForm } from './NetEffectiveRentForm';
import {
  createDefaultInput,
  type NetEffectiveRentFieldErrors,
  type NetEffectiveRentInput,
  type NetEffectiveRentResult,
} from './types';
import { validateNetEffectiveRentInput } from './validation';

const FX_NOTE =
  'Money fields have independent currencies. Amounts normalize into the monthly-rent currency before the lease math. Result currencies only re-express monthly and annual net effective rent. Percent and month counts are never converted.';

function inputsEqual(a: NetEffectiveRentInput, b: NetEffectiveRentInput): boolean {
  return (Object.keys(a) as Array<keyof NetEffectiveRentInput>).every(
    (key) => a[key] === b[key]
  );
}

export function NetEffectiveRentCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const initial = validateNetEffectiveRentInput(defaults, rates);
  const [baseline, setBaseline] = React.useState<NetEffectiveRentInput>(() => defaults);
  const [input, setInput] = React.useState<NetEffectiveRentInput>(() => defaults);
  const [errors, setErrors] = React.useState<NetEffectiveRentFieldErrors>(
    () => initial.errors
  );
  const [result, setResult] = React.useState<NetEffectiveRentResult | null>(
    () => initial.result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: NetEffectiveRentInput) => {
    setInput(next);
    const validation = validateNetEffectiveRentInput(next, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateNetEffectiveRentInput(fresh, rates);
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
        `Lease term: ${input.leaseYears || '0'} yrs ${input.leaseMonths || '0'} mos (${result.leaseMonths} months)`,
        `Monthly rent: ${getCurrencySymbol(input.monthlyRentCurrency)}${input.monthlyRent}/${input.monthlyRentPeriod}`,
        `Rent-free months: ${input.rentFreeMonths || '0'}`,
        `Tenant cash allowance: ${getCurrencySymbol(input.tenantCashAllowanceCurrency)}${input.tenantCashAllowance}`,
        `Operating costs: ${getCurrencySymbol(input.operatingCostsCurrency)}${input.operatingCosts}/${input.operatingCostsPeriod}`,
        `Operating costs %: ${input.operatingCostsPercent || '0'}%`,
        `Net effective rent (monthly): ${getCurrencySymbol(input.monthlyResultCurrency)}${result.formattedMonthly}/mo`,
        `Net effective rent (annual): ${getCurrencySymbol(input.annualResultCurrency)}${result.formattedAnnual}/yr`,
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
        <NetEffectiveRentForm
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
