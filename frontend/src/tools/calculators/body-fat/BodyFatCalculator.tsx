'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { BodyFatForm } from './BodyFatForm';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type BodyFatFieldErrors,
  type BodyFatInput,
  type BodyFatResult,
} from './types';
import { validateBodyFatInput } from './validation';

export function BodyFatCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<BodyFatInput>(() => defaults);
  const [input, setInput] = React.useState<BodyFatInput>(() => defaults);
  const [errors, setErrors] = React.useState<BodyFatFieldErrors>({});
  const [result, setResult] = React.useState<BodyFatResult | null>(null);
  const [detailsOpen, setDetailsOpen] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const recompute = (next: BodyFatInput) => {
    const hasAny =
      next.age.trim() !== '' ||
      next.height.trim() !== '' ||
      next.weight.trim() !== '' ||
      next.neck.trim() !== '' ||
      next.waist.trim() !== '' ||
      next.hip.trim() !== '';
    if (!hasAny) {
      setErrors({});
      setResult(null);
      return;
    }
    const validation = validateBodyFatInput(next);
    // Show field errors only when the user has filled the core trio (or navy tapes).
    const coreReady =
      next.age.trim() !== '' &&
      next.height.trim() !== '' &&
      next.weight.trim() !== '';
    setErrors(coreReady ? validation.errors : {});
    setResult(validation.isValid ? validation.result : null);
  };

  const handleChange = (next: BodyFatInput) => {
    setInput(next);
    recompute(next);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(null);
    setDetailsOpen(false);
    setShared(false);
  };

  const handleClear = () => {
    const empty = createEmptyInput();
    setInput(empty);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);

  // Privacy: share URL + aggregate results only — never raw measurements.
  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;

  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Estimated body fat: ${result.formattedBodyFatPercent}%`,
        `Fat mass: ${result.formattedFatMassKg} kg`,
        `BMI: ${result.formattedBmi} kg/m²`,
        `Lean mass: ${result.formattedLeanMassKg} kg`,
        `Method: ${result.methodLabel}`,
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
            Estimate body fat % with ADA (CUN-BAE), U.S. Navy, or BMI methods.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <BodyFatForm
          input={input}
          errors={errors}
          result={result}
          detailsOpen={detailsOpen}
          onDetailsOpenChange={setDetailsOpen}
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
