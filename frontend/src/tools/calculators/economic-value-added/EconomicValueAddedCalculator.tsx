'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { formatEvaMoney } from './calculation';
import { EvaForm } from './EvaForm';
import { EvaResults } from './EvaResults';
import {
  createDefaultInput,
  createEmptyInput,
  type EvaFieldErrors,
  type EvaInput,
  type EvaResult,
} from './types';
import { validateEvaInput } from './validation';

function inputsEqual(a: EvaInput, b: EvaInput): boolean {
  return (
    a.nopat === b.nopat &&
    a.investedCapital === b.investedCapital &&
    a.waccPercent === b.waccPercent &&
    a.operatingAssets === b.operatingAssets &&
    a.operatingLiabilities === b.operatingLiabilities &&
    a.currency === b.currency
  );
}

export function EconomicValueAddedCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<EvaInput>(() => defaults);
  const [input, setInput] = React.useState<EvaInput>(() => defaults);
  const [errors, setErrors] = React.useState<EvaFieldErrors>({});
  const [result, setResult] = React.useState<EvaResult | null>(() =>
    validateEvaInput(defaults).result
  );
  const [helperInvestedCapital, setHelperInvestedCapital] = React.useState<
    number | null
  >(() => validateEvaInput(defaults).helperInvestedCapital);
  const [shared, setShared] = React.useState(false);

  const apply = (next: EvaInput) => {
    const validation = validateEvaInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
    setHelperInvestedCapital(validation.helperInvestedCapital);
  };

  const handleCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.currency) return;
    apply({ ...input, currency: next });
  };

  const handleApplyHelperCapital = () => {
    if (helperInvestedCapital == null) return;
    apply({
      ...input,
      investedCapital: String(helperInvestedCapital),
    });
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validateEvaInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setHelperInvestedCapital(validation.helperInvestedCapital);
    setShared(false);
  };

  const handleClear = () => {
    const empty = createEmptyInput(input.currency);
    setInput(empty);
    setErrors({});
    setResult(null);
    setHelperInvestedCapital(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const symbol = getCurrencySymbol(input.currency);
  const shareable = result != null;

  const money = (raw: string) => {
    const n = Number(raw.replace(/,/g, ''));
    return Number.isFinite(n)
      ? `${symbol}${formatEvaMoney(n, input.currency)}`
      : `${symbol}${raw}`;
  };

  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        `NOPAT: ${money(input.nopat)}`,
        `Invested capital: ${money(input.investedCapital)}`,
        `WACC: ${result!.formattedWacc}`,
        `Capital charge: ${result!.formattedCapitalCharge}`,
        `Economic value added: ${result!.formattedEva}`,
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
          <p className="text-xs font-normal text-muted-foreground">
            Economic value added from NOPAT, invested capital, and WACC.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <EvaForm
          input={input}
          errors={errors}
          result={result}
          helperInvestedCapital={helperInvestedCapital}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
          onApplyHelperCapital={handleApplyHelperCapital}
        />

        <EvaResults result={result} />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
          shareTitle={metadata.title}
          shareText={metadata.title}
          copyText={summary}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={!dirty && !result}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
