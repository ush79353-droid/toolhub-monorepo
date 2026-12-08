'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { TestGradeForm } from './TestGradeForm';
import {
  DISCLAIMER,
  MODEL_NOTE,
  createEmptyInput,
  type LetterGrade,
  type TestGradeFieldErrors,
  type TestGradeInput,
  type TestGradeResult,
} from './types';
import {
  applyTestGradeEdit,
  clearTestGradeCalculator,
  evaluateTestGrade,
  resetTestGradeCalculator,
  updateGradeScale,
} from './validation';

function inputsEqual(a: TestGradeInput, b: TestGradeInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function TestGradeCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateTestGrade(initial);

  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<TestGradeFieldErrors>(
    () => initialEval.errors,
  );
  const [result, setResult] = React.useState<TestGradeResult | null>(
    () => initialEval.result,
  );
  const [incomplete, setIncomplete] = React.useState(
    () => initialEval.incomplete,
  );
  const [correctDisplay, setCorrectDisplay] = React.useState(
    () => initialEval.correctDisplay,
  );
  const [percentageDisplay, setPercentageDisplay] = React.useState(
    () => initialEval.percentageDisplay,
  );

  const commit = (next: TestGradeInput) => {
    const evaluation = evaluateTestGrade(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
    setIncomplete(evaluation.incomplete);
    setCorrectDisplay(evaluation.correctDisplay);
    setPercentageDisplay(evaluation.percentageDisplay);
  };

  const handleEdit = (patch: Partial<TestGradeInput>) => {
    commit(applyTestGradeEdit(input, patch));
  };

  const handleBandChange = (letter: LetterGrade, minPercent: string) => {
    commit(updateGradeScale(input, letter, minPercent));
  };

  const handleReload = () => {
    const fresh = resetTestGradeCalculator();
    setBaseline(fresh);
    commit(fresh);
  };

  const handleClear = () => {
    const blank = clearTestGradeCalculator();
    setBaseline(blank);
    commit(blank);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary =
    result != null ? formatResultSummary(result, pageUrl) : '';
  const copyText = result?.summaryText ?? '';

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
          <h2 className="text-[15px] font-semibold text-accent">
            Test Grade Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Score percentage and letter grade from points wrong
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <TestGradeForm
          input={input}
          errors={errors}
          result={result}
          incomplete={incomplete}
          correctDisplay={correctDisplay}
          percentageDisplay={percentageDisplay}
          onEdit={handleEdit}
          onBandChange={handleBandChange}
        />
        {result ? (
          <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>
        ) : null}
        <p className="text-xs leading-relaxed text-muted-foreground">
          {DISCLAIMER}
        </p>
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText={summary || metadata.title}
          copyText={copyText || summary}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={!dirty}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
