'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { PitiForm } from './PitiForm';
import { PitiResults } from './PitiResults';
import {
  createDefaultInput,
  createEmptyInput,
  type PitiFieldErrors,
  type PitiInput,
  type PitiResult,
} from './types';
import { validatePitiInput } from './validation';

function inputsEqual(a: PitiInput, b: PitiInput): boolean {
  return (
    a.principal === b.principal &&
    a.termYears === b.termYears &&
    a.termMonths === b.termMonths &&
    a.annualInterestRate === b.annualInterestRate &&
    a.annualPropertyTax === b.annualPropertyTax &&
    a.annualInsurance === b.annualInsurance &&
    a.currency === b.currency
  );
}

export function PitiCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<PitiInput>(() => defaults);
  const [input, setInput] = React.useState<PitiInput>(() => defaults);
  const [errors, setErrors] = React.useState<PitiFieldErrors>({});
  const [result, setResult] = React.useState<PitiResult | null>(() =>
    validatePitiInput(defaults).result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: PitiInput) => {
    const validation = validatePitiInput(next);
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
    const validation = validatePitiInput(fresh);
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
  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        `Principal: ${symbol}${input.principal}`,
        `Term: ${input.termYears} years ${input.termMonths || '0'} months`,
        `Interest rate: ${input.annualInterestRate}%`,
        `Annual property tax: ${symbol}${input.annualPropertyTax}`,
        `Annual insurance: ${symbol}${input.annualInsurance}`,
        `Monthly P&I: ${symbol}${result!.formattedPI}`,
        `Monthly tax: ${symbol}${result!.formattedTax}`,
        `Monthly insurance: ${symbol}${result!.formattedInsurance}`,
        `Total monthly PITI: ${symbol}${result!.formattedPITI}`,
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
 Principal, interest, taxes, and insurance; monthly total.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <PitiForm
          input={input}
          errors={errors}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <PitiResults result={result} />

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
