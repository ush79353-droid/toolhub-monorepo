'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { formatMoneyAmount } from './calculation';
import { EbitdaMultipleForm } from './EbitdaMultipleForm';
import { EbitdaMultipleResults } from './EbitdaMultipleResults';
import {
  createDefaultInput,
  createEmptyInput,
  type EbitdaMultipleFieldErrors,
  type EbitdaMultipleInput,
  type EbitdaMultipleResult,
} from './types';
import { validateEbitdaMultipleInput } from './validation';

function inputsEqual(a: EbitdaMultipleInput, b: EbitdaMultipleInput): boolean {
  return (
    a.cash === b.cash &&
    a.marketCap === b.marketCap &&
    a.minorityInterest === b.minorityInterest &&
    a.preferredEquity === b.preferredEquity &&
    a.debt === b.debt &&
    a.ebitda === b.ebitda &&
    a.currency === b.currency
  );
}

export function EbitdaMultipleCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<EbitdaMultipleInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<EbitdaMultipleInput>(() => defaults);
  const [errors, setErrors] = React.useState<EbitdaMultipleFieldErrors>({});
  const [result, setResult] = React.useState<EbitdaMultipleResult | null>(() =>
    validateEbitdaMultipleInput(defaults).result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: EbitdaMultipleInput) => {
    const validation = validateEbitdaMultipleInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.currency) return;
    apply({ ...input, currency: next });
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validateEbitdaMultipleInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const handleClear = () => {
    const empty = createEmptyInput(input.currency);
    setInput(empty);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const symbol = getCurrencySymbol(input.currency);
  const shareable = result != null;

  const money = (raw: string) => {
    const n = Number(raw.replace(/,/g, ''));
    return Number.isFinite(n)
      ? `${symbol}${formatMoneyAmount(n, input.currency)}`
      : `${symbol}${raw}`;
  };

  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        `Cash: ${money(input.cash)}`,
        `Market capitalization: ${money(input.marketCap)}`,
        `Minority interest: ${money(input.minorityInterest)}`,
        `Preferred equity: ${money(input.preferredEquity)}`,
        `Debt: ${money(input.debt)}`,
        `EBITDA: ${money(input.ebitda)}`,
        `Enterprise value: ${result!.formattedEv}`,
        `EBITDA multiple: ${result!.formattedMultiple ?? 'Undefined'}`,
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
            Enterprise value and EV/EBITDA multiple.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <EbitdaMultipleForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <EbitdaMultipleResults result={result} />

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
