'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { BreastfeedingCalorieForm } from './BreastfeedingCalorieForm';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type BreastfeedingCalorieFieldErrors,
  type BreastfeedingCalorieInput,
  type BreastfeedingCalorieResult,
} from './types';
import { validateBreastfeedingCalorieInput } from './validation';

export function BreastfeedingCalorieCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const [baseline, setBaseline] = React.useState<BreastfeedingCalorieInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<BreastfeedingCalorieInput>(
    () => initial,
  );
  const [errors, setErrors] =
    React.useState<BreastfeedingCalorieFieldErrors>({});
  const [result, setResult] =
    React.useState<BreastfeedingCalorieResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: BreastfeedingCalorieInput) => {
    const validation = validateBreastfeedingCalorieInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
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
  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;

  // Medical / reproductive privacy: share only the public page URL.
  const summary = [
    metadata.title,
    '',
    'Estimate pregnancy and lactation energy needs on Omega Calculators.',
    pageUrl,
  ].join('\n');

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
            Daily energy needs for lactation or pregnancy (IOM DRI EER).
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <BreastfeedingCalorieForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
        />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText="Breastfeeding Calorie Calculator | Omega Calculators"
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
