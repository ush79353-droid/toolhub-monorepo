'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { BenadrylDosageForm } from './BenadrylDosageForm';
import { BenadrylDosageResults } from './BenadrylDosageResults';
import {
  createEmptyInput,
  type BenadrylDosageFieldErrors,
  type BenadrylDosageInput,
  type BenadrylDosageResult,
} from './types';
import { validateBenadrylDosageInput } from './validation';

function inputsEqual(a: BenadrylDosageInput, b: BenadrylDosageInput): boolean {
  return (
    a.ageYearsText === b.ageYearsText &&
    a.ageUnit === b.ageUnit &&
    a.productId === b.productId
  );
}

export function BenadrylDosageCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const [baseline, setBaseline] = React.useState<BenadrylDosageInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<BenadrylDosageInput>(() => initial);
  const [errors, setErrors] = React.useState<BenadrylDosageFieldErrors>({});
  const [result, setResult] = React.useState<BenadrylDosageResult | null>(() =>
    validateBenadrylDosageInput(initial).result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const apply = (next: BenadrylDosageInput) => {
    const validation = validateBenadrylDosageInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(validateBenadrylDosageInput(fresh).result);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setErrors({});
    setResult(validateBenadrylDosageInput(fresh).result);
    setCopied(false);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);

  // Medical privacy: share only the public page URL — never age or dose payload.
  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;
  const shareText = [
    'Benadryl Dosage Calculator — Omega Calculators',
    'Label-based educational dosing reference (not medical advice).',
    pageUrl,
  ].join('\n');

  const handleCopy = async () => {
    if (await copyTextToClipboard(shareText)) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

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
            US OTC label bands · no FX · not medical advice
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <BenadrylDosageForm input={input} errors={errors} onChange={apply} />
        <BenadrylDosageResults result={result} />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText="Benadryl Dosage Calculator — Omega Calculators (educational label reference)."
          copyText={pageUrl}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={!dirty}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
