'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { GestationalAgeForm } from './GestationalAgeForm';
import { localTodayIso } from './calculation';
import {
  createEmptyInput,
  inputsEqual,
  type GestationalAgeFieldErrors,
  type GestationalAgeInput,
  type GestationalAgeResult,
} from './types';
import { validateGestationalAgeInput } from './validation';

export function GestationalAgeCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [todayIso] = React.useState(() => localTodayIso());
  const initial = React.useMemo(
    () => createEmptyInput(todayIso),
    [todayIso],
  );
  const [baseline, setBaseline] = React.useState<GestationalAgeInput>(() => initial);
  const [input, setInput] = React.useState<GestationalAgeInput>(() => initial);
  const [errors, setErrors] = React.useState<GestationalAgeFieldErrors>({});
  const [result, setResult] = React.useState<GestationalAgeResult | null>(null);
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const apply = (next: GestationalAgeInput) => {
    const validation = validateGestationalAgeInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput(localTodayIso());
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(null);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const cleared = createEmptyInput(input.currentDate);
    setInput(cleared);
    setErrors({});
    setResult(null);
    setCopied(false);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);

  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;

  const summary = [
    'Gestational Age Calculator',
    '',
    'Educational gestational age from an estimated due date.',
    'Not ultrasound dating or medical advice.',
    '',
    pageUrl,
    '',
    'Omega Calculators',
  ].join('\n');

  const handleCopy = async () => {
    if (await copyTextToClipboard(summary)) {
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
            Gestational weeks and days from estimated due date.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <GestationalAgeForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
        />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText="Gestational Age Calculator on Omega Calculators"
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