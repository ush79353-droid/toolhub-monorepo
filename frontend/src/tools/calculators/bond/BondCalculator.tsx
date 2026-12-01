'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { FREQUENCY_LABEL } from './calculation';
import { BondForm } from './BondForm';
import {
  createDefaultInput,
  type BondFieldErrors,
  type BondInput,
  type BondResult,
} from './types';
import { validateBondInput } from './validation';

function inputsEqual(a: BondInput, b: BondInput): boolean {
  return (
    a.price === b.price &&
    a.faceValue === b.faceValue &&
    a.yieldPercent === b.yieldPercent &&
    a.timeToMaturityYears === b.timeToMaturityYears &&
    a.annualCoupon === b.annualCoupon &&
    a.couponMode === b.couponMode &&
    a.couponFrequency === b.couponFrequency
  );
}

export function BondCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const initial = validateBondInput(defaults);
  const [baseline, setBaseline] = React.useState<BondInput>(() => defaults);
  const [input, setInput] = React.useState<BondInput>(() => defaults);
  const [errors, setErrors] = React.useState<BondFieldErrors>(() => initial.errors);
  const [result, setResult] = React.useState<BondResult | null>(() => initial.result);
  const [shared, setShared] = React.useState(false);

  const applyDraft = (next: BondInput) => {
    setInput(next);
    const partial = validateBondInput(next);
    setErrors(partial.errors);
  };

  const handleCalculate = () => {
    const validation = validateBondInput(input);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateBondInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Price: $${result.formattedPrice}`,
        `Face value: $${result.formattedFaceValue}`,
        `Yield: ${result.formattedYieldPercent}%`,
        `Time to maturity: ${result.formattedTimeToMaturityYears} years`,
        result.couponMode === 'percent'
          ? `Annual coupon: ${result.formattedAnnualCoupon}%`
          : `Annual coupon: $${result.formattedAnnualCoupon}`,
        `Coupon frequency: ${FREQUENCY_LABEL[result.couponFrequency]}`,
        `Solved: ${result.solvedField}`,
        result.summaryText,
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
            Coupon-date bond pricing in USD. Leave one field blank and click Calculate.
          </p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <BondForm
          input={input}
          errors={errors}
          result={result}
          onChange={applyDraft}
          onCalculate={handleCalculate}
          onClear={handleReset}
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
