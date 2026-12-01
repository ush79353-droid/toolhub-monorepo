'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { MelatoninDosageForm } from './MelatoninDosageForm';
import { MelatoninDosageResults } from './MelatoninDosageResults';
import {
  createDefaultInput,
  createEmptyInput,
  type MelatoninDosageFieldErrors,
  type MelatoninDosageInput,
  type MelatoninDosageResult,
} from './types';
import { validateMelatoninDosageInput } from './validation';

function inputsEqual(a: MelatoninDosageInput, b: MelatoninDosageInput): boolean {
  return (
    a.indication === b.indication &&
    a.medicationType === b.medicationType &&
    a.durationText === b.durationText &&
    a.durationUnit === b.durationUnit
  );
}

export function MelatoninDosageCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const [baseline, setBaseline] = React.useState<MelatoninDosageInput>(
    () => initial
  );
  const [input, setInput] = React.useState<MelatoninDosageInput>(() => initial);
  const [errors, setErrors] = React.useState<MelatoninDosageFieldErrors>({});
  const [result, setResult] = React.useState<MelatoninDosageResult | null>(() =>
    validateMelatoninDosageInput(initial).result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: MelatoninDosageInput) => {
    const validation = validateMelatoninDosageInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validateMelatoninDosageInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const handleClear = () => {
    const empty = createEmptyInput();
    const validation = validateMelatoninDosageInput(empty);
    setInput(empty);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);

  // Medical privacy: share the public page URL only (no regimen payload).
  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href.split('?')[0]
      : '/tools/' + metadata.slug;

  const summary = [
    `${metadata.title} | Omega Calculators`,
    'Educational melatonin label / SmPC lookup — not medical advice.',
    pageUrl,
  ].join('\n');

  return (
    <section
      aria-label={`${metadata.title} calculator panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed ? 'shadow-sm' : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
    <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
      <h2 className="text-[15px] font-semibold text-accent">Calculator</h2>
      {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
    </div>
      <div className="space-y-4 p-4 sm:p-5">
<MelatoninDosageForm input={input} errors={errors} onChange={apply} />

      <MelatoninDosageResults result={result} />
        <CalculatorActionsBar
        toolSlug={metadata.slug}
        shareUrl={pageUrl}
        shareTitle={metadata.title}
        shareText={metadata.title}
        copyText={summary}
        onReload={handleReload}
        onClear={handleClear}
        clearDisabled={!dirty}
        feedbackStorageKey={`tool-feedback:${metadata.slug}`}
      />
      </div>
    </section>
  );
}
