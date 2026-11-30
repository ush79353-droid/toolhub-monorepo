'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { SteroidConversionForm } from './SteroidConversionForm';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type SteroidConversionInput,
  type SteroidConversionResult,
  type SteroidFieldErrors,
} from './types';
import { validateSteroidConversionInput } from './validation';

export function SteroidConversionCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<SteroidFieldErrors>({});
  const [result, setResult] = React.useState<SteroidConversionResult | null>(
    () => validateSteroidConversionInput(initial).result,
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: SteroidConversionInput) => {
    const validation = validateSteroidConversionInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(validateSteroidConversionInput(fresh).result);
    setShared(false);
  };

  const handleClear = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setErrors({});
    setResult(validateSteroidConversionInput(fresh).result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;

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
            Educational systemic glucocorticoid dose equivalents (published
            anti-inflammatory table).
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <SteroidConversionForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
        />

        <p className="text-xs italic text-muted-foreground">
          Always double-check the calculations, the dosing information and
          contraindications on the leaflet; consult your health provider before
          administering any medication. This tool cannot replace real medical
          consultation.
        </p>

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText="Steroid Conversion Calculator on Omega Calculators"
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
