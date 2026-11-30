'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { InfantTylenolDosageForm } from './InfantTylenolDosageForm';
import { InfantTylenolDosageResults } from './InfantTylenolDosageResults';
import {
  createEmptyInput,
  inputsEqual,
  type InfantTylenolDosageFieldErrors,
  type InfantTylenolDosageInput,
  type InfantTylenolDosageResult,
} from './types';
import { validateInfantTylenolDosageInput } from './validation';

export function InfantTylenolDosageCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const [baseline, setBaseline] = React.useState<InfantTylenolDosageInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<InfantTylenolDosageInput>(
    () => initial,
  );
  const [errors, setErrors] = React.useState<InfantTylenolDosageFieldErrors>(
    {},
  );
  const [result, setResult] =
    React.useState<InfantTylenolDosageResult | null>(() =>
      validateInfantTylenolDosageInput(initial).result,
    );
  const [shared, setShared] = React.useState(false);

  const apply = (next: InfantTylenolDosageInput) => {
    const validation = validateInfantTylenolDosageInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(validateInfantTylenolDosageInput(fresh).result);
    setShared(false);
  };

  const handleClear = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setErrors({});
    setResult(validateInfantTylenolDosageInput(fresh).result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;

  // Medical privacy: share/copy = public page URL only — never age/weight/dose.
  const summary = [
    metadata.title,
    '',
    'Educational acetaminophen dosing lookup on Omega Calculators.',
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
            Educational OTC acetaminophen label lookup (not medical advice).
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <InfantTylenolDosageForm
          input={input}
          errors={errors}
          onChange={apply}
        />

        <InfantTylenolDosageResults result={result} />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText="Infant Tylenol Dosage Calculator | Omega Calculators"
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
