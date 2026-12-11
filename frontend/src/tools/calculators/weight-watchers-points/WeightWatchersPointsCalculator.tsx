'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import {
  formatAmount,
  formatResultSummary,
  fromGrams,
  parseNumber,
  toGrams,
} from './calculation';
import { WeightWatchersPointsForm } from './WeightWatchersPointsForm';
import {
  createDefaultInput,
  inputsEqual,
  type MassUnit,
  type WeightWatchersPointsFieldErrors,
  type WeightWatchersPointsInput,
  type WeightWatchersPointsResult,
} from './types';
import { validateWeightWatchersPointsInput } from './validation';

function convertMassText(
  text: string,
  from: MassUnit,
  to: MassUnit,
): string {
  if (from === to) return text;
  const raw = parseNumber(text);
  if (raw === null) return text;
  return formatAmount(fromGrams(toGrams(raw, from), to));
}

export function WeightWatchersPointsCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const [baseline, setBaseline] = React.useState(initial);
  const [input, setInput] = React.useState(initial);
  const [errors, setErrors] = React.useState<WeightWatchersPointsFieldErrors>(
    {},
  );
  const [result, setResult] = React.useState<WeightWatchersPointsResult | null>(
    () => validateWeightWatchersPointsInput(initial).result,
  );

  const apply = (next: WeightWatchersPointsInput) => {
    const v = validateWeightWatchersPointsInput(next);
    setInput(next);
    setErrors(v.errors);
    setResult(v.result);
  };

  const onFormChange = (next: WeightWatchersPointsInput) => {
    // Preserve physical mass when only a unit selector changes.
    let patched = next;
    if (next.sugarUnit !== input.sugarUnit) {
      patched = {
        ...patched,
        sugarText: convertMassText(
          input.sugarText,
          input.sugarUnit,
          next.sugarUnit,
        ),
      };
    }
    if (next.proteinUnit !== input.proteinUnit) {
      patched = {
        ...patched,
        proteinText: convertMassText(
          input.proteinText,
          input.proteinUnit,
          next.proteinUnit,
        ),
      };
    }
    if (next.saturatedFatUnit !== input.saturatedFatUnit) {
      patched = {
        ...patched,
        saturatedFatText: convertMassText(
          input.saturatedFatText,
          input.saturatedFatUnit,
          next.saturatedFatUnit,
        ),
      };
    }
    apply(patched);
  };

  const reload = () => {
    const fresh = createDefaultInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(validateWeightWatchersPointsInput(fresh).result);
  };

  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : `/tools/${metadata.slug}`;

  const summary = formatResultSummary(
    metadata.title,
    input,
    result,
    pageUrl,
  );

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
            Educational SmartPoints from calories, sugar, protein, and sat fat.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <WeightWatchersPointsForm
          input={input}
          errors={errors}
          result={result}
          onChange={onFormChange}
        />

        
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={
            typeof window !== 'undefined' ? window.location.href : undefined
          }
          shareTitle={metadata.title}
          copyText={summary}
          shareText={summary}
          onReload={reload}
          onClear={reload}
          clearDisabled={inputsEqual(input, baseline)}
        />
      </div>
    </section>
  );
}
