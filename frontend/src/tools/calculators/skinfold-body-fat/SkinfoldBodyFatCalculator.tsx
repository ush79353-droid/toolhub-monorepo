'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { SkinfoldBodyFatForm } from './SkinfoldBodyFatForm';
import { SkinfoldBodyFatResults } from './SkinfoldBodyFatResults';
import {
  createDefaultInput,
  createEmptyInput,
  createExampleFemaleInput,
  createExampleMaleInput,
  inputsEqual,
  type SkinfoldBodyFatFieldErrors,
  type SkinfoldBodyFatInput,
  type SkinfoldBodyFatResult,
} from './types';
import { validateSkinfoldBodyFatInput } from './validation';

export function SkinfoldBodyFatCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const [baseline, setBaseline] = React.useState<SkinfoldBodyFatInput>(
    () => initial
  );
  const [input, setInput] = React.useState<SkinfoldBodyFatInput>(() => initial);
  const [errors, setErrors] = React.useState<SkinfoldBodyFatFieldErrors>({});
  const [result, setResult] = React.useState<SkinfoldBodyFatResult | null>(null);
  const [gateMessage, setGateMessage] = React.useState<string | null>(
    'Age under 17 is outside the adult Durnin–Womersley bands used here. Select 17–19 or an older band to estimate body fat %.'
  );
  const [aboutOpen, setAboutOpen] = React.useState(true);
  const [sitesOpen, setSitesOpen] = React.useState(true);
  const [resultOpen, setResultOpen] = React.useState(true);
  const [shared, setShared] = React.useState(false);

  const apply = (next: SkinfoldBodyFatInput) => {
    const validation = validateSkinfoldBodyFatInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
    setGateMessage(validation.gateMessage);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validateSkinfoldBodyFatInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setGateMessage(validation.gateMessage);
    setAboutOpen(true);
    setSitesOpen(true);
    setResultOpen(true);
    setShared(false);
  };

  const handleClear = () => {
    const empty = createEmptyInput();
    const validation = validateSkinfoldBodyFatInput(empty);
    setInput(empty);
    setErrors(validation.errors);
    setResult(validation.result);
    setGateMessage(validation.gateMessage);
    setShared(false);
  };

  const loadExample = (kind: 'male' | 'female') => {
    apply(kind === 'male' ? createExampleMaleInput() : createExampleFemaleInput());
  };

  const dirty = !inputsEqual(input, baseline);

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href.split('?')[0]
      : '/tools/' + metadata.slug;

  // Medical privacy: share page URL only (no measurements).
  const summary = [
    `${metadata.title} | Omega Calculators`,
    'Educational Durnin–Womersley skinfold body-fat estimate — not medical advice.',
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
<SkinfoldBodyFatForm
        input={input}
        errors={errors}
        gateMessage={gateMessage}
        aboutOpen={aboutOpen}
        sitesOpen={sitesOpen}
        resultOpen={resultOpen}
        onAboutOpenChange={setAboutOpen}
        onSitesOpenChange={setSitesOpen}
        onResultOpenChange={setResultOpen}
        onChange={apply}
        formattedBodyFat={result?.formattedBodyFatPercent ?? ''}
      />

      <SkinfoldBodyFatResults result={result} />

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
        <span className="text-muted-foreground">Check our examples:</span>
        <button
          type="button"
          className="font-medium text-primary underline-offset-2 hover:underline"
          onClick={() => loadExample('male')}
        >
          Example 1 — Male
        </button>
        <button
          type="button"
          className="font-medium text-primary underline-offset-2 hover:underline"
          onClick={() => loadExample('female')}
        >
          Example 2 — Female
        </button>
      </div>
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
