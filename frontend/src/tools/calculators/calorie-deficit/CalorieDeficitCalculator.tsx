'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { CalorieDeficitForm } from './CalorieDeficitForm';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type CalorieDeficitFieldErrors,
  type CalorieDeficitInput,
  type CalorieDeficitResult,
} from './types';
import { validateCalorieDeficitInput } from './validation';

export function CalorieDeficitCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<CalorieDeficitInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<CalorieDeficitInput>(() => defaults);
  const [errors, setErrors] = React.useState<CalorieDeficitFieldErrors>({});
  const [result, setResult] = React.useState<CalorieDeficitResult | null>(null);
  const [shared, setShared] = React.useState(false);

  // Live recalculation when inputs change (screenshot has no Calculate button).
  React.useEffect(() => {
    const incomplete =
      !input.ageYears.trim() ||
      !input.heightValue.trim() ||
      !input.currentWeightValue.trim() ||
      !input.targetWeightValue.trim() ||
      !input.targetDate.trim();
    if (incomplete) {
      setErrors({});
      setResult(null);
      return;
    }
    const validation = validateCalorieDeficitInput(input);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  }, [input]);

  const handleChange = (next: CalorieDeficitInput) => {
    setInput(next);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    setInput(fresh);
    setBaseline(fresh);
    setShared(false);
  };

  const handleClear = () => {
    setInput(createEmptyInput());
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;

  // Privacy: share URL + deficit figures only — no personal biometrics.
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Daily deficit: ${result.formattedDailyDeficit} kcal/day`,
        `Suggested intake: ${result.formattedPlannedIntake} kcal/day`,
        result.disclaimer,
        '',
        `Calculator: ${pageUrl}`,
      ].join('\n')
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
            Estimate the daily calorie deficit to reach a lower weight by a
            target date.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <CalorieDeficitForm
          input={input}
          errors={errors}
          result={result}
          onChange={handleChange}
        />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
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
