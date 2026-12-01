'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import {
  getCurrencySymbol,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import { formatRoicMoney } from './calculation';
import { RoicForm } from './RoicForm';
import { RoicResults } from './RoicResults';
import {
  createDefaultInput,
  createEmptyInput,
  type RoicFieldErrors,
  type RoicInput,
  type RoicResult,
} from './types';
import { validateRoicInput } from './validation';

function inputsEqual(a: RoicInput, b: RoicInput): boolean {
  return (
    a.ebit === b.ebit &&
    a.taxRate === b.taxRate &&
    a.equity === b.equity &&
    a.debt === b.debt &&
    a.useAverageCapital === b.useAverageCapital &&
    a.beginningCapital === b.beginningCapital &&
    a.endingCapital === b.endingCapital &&
    a.currency === b.currency
  );
}

export function RoicCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<RoicInput>(() => defaults);
  const [input, setInput] = React.useState<RoicInput>(() => defaults);
  const [errors, setErrors] = React.useState<RoicFieldErrors>({});
  const [result, setResult] = React.useState<RoicResult | null>(() =>
    validateRoicInput(defaults).result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: RoicInput) => {
    const validation = validateRoicInput(next);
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
    const validation = validateRoicInput(fresh);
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
      ? `${symbol}${formatRoicMoney(n, input.currency)}`
      : `${symbol}${raw}`;
  };

  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        '',
        `EBIT: ${money(input.ebit)}`,
        `Tax Rate: ${input.taxRate}%`,
        `NOPAT: ${result!.formattedNopat}`,
        '',
        input.useAverageCapital
          ? `Beginning Invested Capital: ${money(input.beginningCapital)}`
          : `Equity: ${money(input.equity)}`,
        input.useAverageCapital
          ? `Ending Invested Capital: ${money(input.endingCapital)}`
          : `Debt: ${money(input.debt)}`,
        `Invested Capital: ${result!.formattedInvestedCapital}`,
        '',
        `ROIC: ${result!.formattedRoic}`,
        '',
        'Formula:',
        'ROIC = NOPAT / Invested Capital × 100',
        '',
        `Calculator: ${typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}`,
      ]
        .filter((line) => line !== null)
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
            Return on invested capital (ROIC) from NOPAT and capital.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <RoicForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <RoicResults result={result} />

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
