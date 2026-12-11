'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { MealCalorieForm } from './MealCalorieForm';
import { MealCalorieResults } from './MealCalorieResults';
import {
  createDefaultInput,
  createThreeMealFixtureInput,
  inputsEqual,
  type MealCalorieFieldErrors,
  type MealCalorieInput,
  type MealCalorieResult,
} from './types';
import { formatResultSummary } from './calculation';
import { validateMealCalorieInput } from './validation';

export function MealCalorieCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [baseline, setBaseline] = React.useState(createDefaultInput);
  const [input, setInput] = React.useState(createDefaultInput);
  const [errors, setErrors] = React.useState<MealCalorieFieldErrors>(() =>
    validateMealCalorieInput(createDefaultInput()).errors,
  );
  const [result, setResult] = React.useState<MealCalorieResult | null>(() =>
    validateMealCalorieInput(createDefaultInput()).result,
  );

  const apply = (next: MealCalorieInput) => {
    const validation = validateMealCalorieInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(null);
    const validation = validateMealCalorieInput(fresh);
    setResult(validation.result);
  };

  const handleClear = () => {
    const cleared = createDefaultInput();
    setInput(cleared);
    setErrors({});
    const validation = validateMealCalorieInput(cleared);
    setResult(validation.result);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;
  const summary = formatResultSummary(metadata.title, input, result, pageUrl);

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
            Split daily calories across meals.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <MealCalorieForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onLoadFixture={() => apply(createThreeMealFixtureInput())}
        />
        <MealCalorieResults result={result} />

        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          copyText={summary}
          shareText={summary}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={!dirty && !result}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}