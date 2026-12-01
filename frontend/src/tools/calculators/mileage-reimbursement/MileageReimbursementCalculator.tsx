'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { MileageReimbursementForm } from './MileageReimbursementForm';
import {
  createDefaultInput,
  type MileageReimbursementFieldErrors,
  type MileageReimbursementInput,
  type MileageReimbursementResult,
} from './types';
import { validateMileageReimbursementInput } from './validation';

function inputsEqual(
  a: MileageReimbursementInput,
  b: MileageReimbursementInput
): boolean {
  return (
    a.periodId === b.periodId &&
    a.businessDistance === b.businessDistance &&
    a.businessUnit === b.businessUnit &&
    a.medicalDistance === b.medicalDistance &&
    a.medicalUnit === b.medicalUnit &&
    a.charityDistance === b.charityDistance &&
    a.charityUnit === b.charityUnit
  );
}

export function MileageReimbursementCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const initial = validateMileageReimbursementInput(defaults);
  const [baseline, setBaseline] = React.useState<MileageReimbursementInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<MileageReimbursementInput>(
    () => defaults
  );
  const [errors, setErrors] = React.useState<MileageReimbursementFieldErrors>(
    () => initial.errors
  );
  const [result, setResult] = React.useState<MileageReimbursementResult | null>(
    () => initial.result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: MileageReimbursementInput) => {
    setInput(next);
    const validation = validateMileageReimbursementInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateMileageReimbursementInput(fresh);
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
        `IRS period: ${result.periodLabel}`,
        `Business rate: $${result.formattedBusinessRate}/mi · distance ${input.businessDistance} ${input.businessUnit}`,
        `Medical rate: $${result.formattedMedicalRate}/mi · distance ${input.medicalDistance} ${input.medicalUnit}`,
        `Charity rate: $${result.formattedCharityRate}/mi · distance ${input.charityDistance} ${input.charityUnit}`,
        `Mileage deduction (nominal): $${result.formattedTotal}`,
        result.sourceNote,
        'Educational IRS standard-mileage estimate; not automatic deductibility or employer reimbursement.',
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
            Fixed USD · verified IRS standard mileage rates · mi/km conversion
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <MileageReimbursementForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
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
