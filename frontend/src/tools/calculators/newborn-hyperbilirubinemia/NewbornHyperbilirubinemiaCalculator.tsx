'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { NewbornHyperbilirubinemiaForm } from './NewbornHyperbilirubinemiaForm';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type NewbornBiliFieldErrors,
  type NewbornBiliInput,
  type NewbornBiliResult,
} from './types';
import { validateNewbornBiliInput } from './validation';

export function NewbornHyperbilirubinemiaCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const initialValidation = validateNewbornBiliInput(initial);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<NewbornBiliFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<NewbornBiliResult | null>(
    () => initialValidation.result,
  );
  const [unavailableReason, setUnavailableReason] = React.useState<string | null>(
    () => initialValidation.unavailableReason,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const apply = (next: NewbornBiliInput) => {
    const validation = validateNewbornBiliInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
    setUnavailableReason(validation.unavailableReason);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validateNewbornBiliInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setUnavailableReason(validation.unavailableReason);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const fresh = createEmptyInput();
    const validation = validateNewbornBiliInput(fresh);
    setInput(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setUnavailableReason(validation.unavailableReason);
    setCopied(false);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;

  const summary = [
    'Newborn Hyperbilirubinemia Assessment (historical AAP 2004)',
    '',
    result
      ? [
          `Age: ${result.ageHours} h · tier ${result.riskTier}`,
          `Phototherapy: ${result.phototherapyMgDl} mg/dL`,
          `Exchange: ${result.exchangeMgDl} mg/dL`,
        ].join('\n')
      : unavailableReason ?? '',
    pageUrl,
    '',
    'Omega Calculators — historical educational thresholds',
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
<NewbornHyperbilirubinemiaForm
        input={input}
        errors={errors}
        result={result}
        unavailableReason={unavailableReason}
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
        clearDisabled={!dirty && !copied}
        feedbackStorageKey={`tool-feedback:${metadata.slug}`}
      />
      </div>
    </section>
  );
}
