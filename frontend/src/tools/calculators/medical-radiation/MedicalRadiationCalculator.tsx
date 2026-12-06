'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { MedicalRadiationForm } from './MedicalRadiationForm';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type MedicalRadiationFieldErrors,
  type MedicalRadiationInput,
  type MedicalRadiationResult,
} from './types';
import { validateMedicalRadiationInput } from './validation';

export function MedicalRadiationCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const initial = validateMedicalRadiationInput(defaults);
  const [baseline, setBaseline] = React.useState(() => defaults);
  const [input, setInput] = React.useState(() => defaults);
  const [errors, setErrors] = React.useState<MedicalRadiationFieldErrors>(
    () => initial.errors,
  );
  const [result, setResult] = React.useState<MedicalRadiationResult | null>(
    () => initial.result,
  );
  const [resolvedDose, setResolvedDose] = React.useState<number | null>(
    () => initial.resolvedEffectiveDoseMSv,
  );

  const apply = (next: MedicalRadiationInput) => {
    const validation = validateMedicalRadiationInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
    setResolvedDose(validation.resolvedEffectiveDoseMSv);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    setBaseline(fresh);
    apply(fresh);
  };

  const handleClear = () => {
    const empty = createEmptyInput();
    setInput(empty);
    setErrors({});
    setResult(null);
    setResolvedDose(null);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : `/tools/${metadata.slug}`;

  const summary = [
    `${metadata.title} | Omega Calculators`,
    result
      ? `${result.examLabel}: ${result.formattedTotalDose} mSv total (${result.formattedPercentAnnual}% of US annual reference). Educational only.`
      : 'Medical radiation effective dose worksheet (URL only; exam selections are not stored or shared).',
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
            Typical effective dose per exam × number of exams.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <MedicalRadiationForm
          input={input}
          errors={errors}
          result={result}
          resolvedEffectiveDoseMSv={resolvedDose}
          onChange={apply}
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