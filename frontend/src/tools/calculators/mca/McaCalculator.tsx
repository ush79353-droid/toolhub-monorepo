'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { McaForm } from './McaForm';
import {
  createEmptyInput,
  inputsEqual,
  type McaFieldErrors,
  type McaInput,
  type McaResult,
} from './types';
import { validateMcaInput } from './validation';

export function McaCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const [baseline, setBaseline] = React.useState<McaInput>(() => initial);
  const [input, setInput] = React.useState<McaInput>(() => initial);
  const [errors, setErrors] = React.useState<McaFieldErrors>({});
  const [result, setResult] = React.useState<McaResult | null>(null);
  const [medianDisplay, setMedianDisplay] = React.useState('');
  const [medianUnavailable, setMedianUnavailable] = React.useState(false);
  const [twinGapNote, setTwinGapNote] = React.useState<string | undefined>();
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const apply = (next: McaInput) => {
    const validation = validateMcaInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
    setMedianDisplay(validation.medianDisplay.formattedMedian);
    setMedianUnavailable(validation.medianDisplay.medianPsvCm == null);
    setTwinGapNote(validation.medianDisplay.twinReferenceGap);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(null);
    apply(fresh);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const cleared: McaInput = { ...input, psvText: '' };
    setErrors({});
    setResult(null);
    setCopied(false);
    setShared(false);
    apply(cleared);
  };

  React.useEffect(() => {
    apply(initial);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- mount baseline median only
  }, []);

  const dirty = !inputsEqual(input, baseline);

  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;

  const summary = [
    'MCA Calculator',
    '',
    'Educational fetal MCA peak systolic velocity MoM.',
    'Not fetal anemia management or medical advice.',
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
        isEmbed
          ? 'shadow-sm'
          : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">Calculator</h2>
          <p className="text-xs font-normal text-muted-foreground">
            Fetal MCA peak systolic velocity MoM (educational).
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <McaForm
          input={input}
          errors={errors}
          result={result}
          medianDisplay={medianDisplay}
          medianUnavailable={medianUnavailable}
          twinGapNote={twinGapNote}
          onChange={apply}
        />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText="MCA Calculator on Omega Calculators"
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