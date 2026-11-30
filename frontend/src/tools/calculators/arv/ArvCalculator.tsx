'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { ArvForm } from './ArvForm';
import { ArvResults } from './ArvResults';
import {
  createDefaultInput,
  type ArvFieldErrors,
  type ArvInput,
  type ArvResult,
} from './types';
import { validateArvInput } from './validation';

function inputsEqual(a: ArvInput, b: ArvInput): boolean {
  return (
    a.method === b.method &&
    a.propertyValue === b.propertyValue &&
    a.averagePrice === b.averagePrice &&
    a.propertyArea === b.propertyArea &&
    a.areaUnit === b.areaUnit &&
    a.renovationValue === b.renovationValue &&
    a.renovationCost === b.renovationCost &&
    a.purchaseRulePercent === b.purchaseRulePercent &&
    a.purchasePrice === b.purchasePrice &&
    a.targetRoiPercent === b.targetRoiPercent &&
    a.currency === b.currency
  );
}

export function ArvCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<ArvInput>(() => defaults);
  const [input, setInput] = React.useState<ArvInput>(() => defaults);
  const [errors, setErrors] = React.useState<ArvFieldErrors>({});
  const [result, setResult] = React.useState<ArvResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: ArvInput) => {
    const validation = validateArvInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.currency) return;
    apply({ ...input, currency: next });
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateArvInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const symbol = getCurrencySymbol(input.currency);
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `ARV: ${symbol}${result.formattedArv} ${result.currency}`,
        result.formattedMaximumBid
          ? `Maximum bid: ${symbol}${result.formattedMaximumBid} ${result.currency}`
          : null,
        result.formattedRoi !== null ? `ROI: ${result.formattedRoi}%` : null,
        result.formattedTargetPurchasePrice
          ? `Target-ROI purchase price: ${symbol}${result.formattedTargetPurchasePrice} ${result.currency}`
          : null,
        'Formulas: ARV = PV + VR; MBP = ARV × P/100 − RC; ROI = (ARV − PP − RC)/(PP + RC) × 100',
        'Simplified estimate: excludes financing, holding, closing, selling costs, and taxes.',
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
            Estimate after-repair value, a rule-based maximum bid, and simplified
            gross ROI.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <ArvForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <ArvResults result={result} />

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
