'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { SocialSecurityForm } from './SocialSecurityForm';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type SocialSecurityFieldErrors,
  type SocialSecurityInput,
  type SocialSecurityResult,
} from './types';
import { validateSocialSecurityInput } from './validation';

export function SocialSecurityCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<SocialSecurityInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<SocialSecurityInput>(() => defaults);
  const [errors, setErrors] = React.useState<SocialSecurityFieldErrors>({});
  const [result, setResult] = React.useState<SocialSecurityResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const handleChange = (next: SocialSecurityInput) => {
    setInput(next);
    setErrors({});
    setResult(null);
  };

  const handleCalculate = () => {
    const validation = validateSocialSecurityInput(input);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const handleClear = () => {
    setInput(createEmptyInput());
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Birth year: ${result.birthYear}`,
        `FRA: ${result.fraLabel}`,
        `Life expectancy: ${result.lifeExpectancy}`,
        `Return: ${result.annualReturnPercent}% / yr`,
        `COLA: ${result.colaPercent}% / yr`,
        `PIA at FRA: ${result.formattedPiaMonthly}/mo`,
        `Ideal claim age: ${result.idealClaimAge}`,
        `Starting monthly: ${result.formattedIdealStartingMonthly}`,
        `Cumulative (nominal): ${result.formattedIdealCumulative}`,
        `Invested @ LE: ${result.formattedIdealInvested}`,
        result.formattedBreakEvenVs62
          ? `Break-even vs 62: ${result.formattedBreakEvenVs62}`
          : null,
        result.disclaimer,
        '',
        `Calculator: ${typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}`,
      ]
        .filter(Boolean)
        .join('\n')
    : '';

  return (
    <section
      aria-label={`${metadata.title} calculator panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed
          ? 'shadow-sm'
          : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">Calculator</h2>
          <p className="text-xs font-normal text-muted-foreground">
            Find a financially preferable Social Security claiming age (62–70).
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <SocialSecurityForm
          input={input}
          errors={errors}
          result={result}
          onChange={handleChange}
          onCalculate={handleCalculate}
          onClear={handleClear}
        />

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
