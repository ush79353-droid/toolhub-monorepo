'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import {
  coeffLabel,
  MODEL_NOTE,
  polynomialTemplate,
} from './calculation';
import {
  DEGREE_LABELS,
  DEGREE_OPTIONS,
  resizeCoeffs,
  type MultiplyingPolynomialsFieldErrors,
  type MultiplyingPolynomialsInput,
  type MultiplyingPolynomialsResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3.5 py-3.5';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-3.5 py-3 text-sm text-accent';

interface Props {
  input: MultiplyingPolynomialsInput;
  errors: MultiplyingPolynomialsFieldErrors;
  result: MultiplyingPolynomialsResult | null;
  incomplete: boolean;
  onChange: (next: MultiplyingPolynomialsInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function ExpandSection({
  title,
  open,
  onToggle,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <div className="rounded-lg border border-border bg-white">
      <button
        type="button"
        className="flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left text-sm font-medium text-accent"
        aria-expanded={open}
        onClick={onToggle}
      >
        <span>{title}</span>
        {open ? (
          <ChevronUp className="h-4 w-4" aria-hidden />
        ) : (
          <ChevronDown className="h-4 w-4" aria-hidden />
        )}
      </button>
      {open ? <div className="border-t border-border px-3 py-3">{children}</div> : null}
    </div>
  );
}

function CoefficientGrid({
  letter,
  degree,
  coeffs,
  onCoeffChange,
}: {
  letter: 'a' | 'b';
  degree: number;
  coeffs: string[];
  onCoeffChange: (power: number, value: string) => void;
}) {
  const powers = Array.from({ length: degree + 1 }, (_, i) => degree - i);
  return (
    <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
      {powers.map((power) => (
        <div key={`${letter}-${power}`}>
          <label
            className={labelClass}
            htmlFor={`mpoly-${letter}-${power}`}
          >
            {coeffLabel(letter, power)}
          </label>
          <input
            id={`mpoly-${letter}-${power}`}
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={coeffs[power] ?? ''}
            placeholder="0"
            onChange={(e) => onCoeffChange(power, e.target.value)}
          />
        </div>
      ))}
    </div>
  );
}

export function MultiplyingPolynomialsForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [p1Open, setP1Open] = useState(true);
  const [p2Open, setP2Open] = useState(true);
  const [resultOpen, setResultOpen] = useState(true);
  const [stepsOpen, setStepsOpen] = useState(true);

  const setDegreeP1 = (degreeP1: number) => {
    onChange({
      ...input,
      degreeP1,
      coeffsP1: resizeCoeffs(input.coeffsP1, degreeP1),
    });
  };

  const setDegreeP2 = (degreeP2: number) => {
    onChange({
      ...input,
      degreeP2,
      coeffsP2: resizeCoeffs(input.coeffsP2, degreeP2),
    });
  };

  const setCoeffP1 = (power: number, value: string) => {
    const coeffsP1 = resizeCoeffs(input.coeffsP1, input.degreeP1);
    coeffsP1[power] = value;
    onChange({ ...input, coeffsP1 });
  };

  const setCoeffP2 = (power: number, value: string) => {
    const coeffsP2 = resizeCoeffs(input.coeffsP2, input.degreeP2);
    coeffsP2[power] = value;
    onChange({ ...input, coeffsP2 });
  };

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <ExpandSection
        title="Polynomial (P₁)"
        open={p1Open}
        onToggle={() => setP1Open((v) => !v)}
      >
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="mpoly-degree-p1">
            Degree
          </label>
          <select
            id="mpoly-degree-p1"
            className={inputClass}
            value={input.degreeP1}
            onChange={(e) => setDegreeP1(Number(e.target.value))}
          >
            {DEGREE_OPTIONS.map((d) => (
              <option key={d} value={d}>
                {DEGREE_LABELS[d]}
              </option>
            ))}
          </select>
          <p className="mt-3 overflow-x-auto text-sm tabular-nums text-accent">
            P₁(x) = {polynomialTemplate('a', input.degreeP1)}
          </p>
          <CoefficientGrid
            letter="a"
            degree={input.degreeP1}
            coeffs={input.coeffsP1}
            onCoeffChange={setCoeffP1}
          />
          <FieldError message={errors.coeffsP1} />
        </div>
      </ExpandSection>

      <ExpandSection
        title="Polynomial (P₂)"
        open={p2Open}
        onToggle={() => setP2Open((v) => !v)}
      >
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="mpoly-degree-p2">
            Degree
          </label>
          <select
            id="mpoly-degree-p2"
            className={inputClass}
            value={input.degreeP2}
            onChange={(e) => setDegreeP2(Number(e.target.value))}
          >
            {DEGREE_OPTIONS.map((d) => (
              <option key={d} value={d}>
                {DEGREE_LABELS[d]}
              </option>
            ))}
          </select>
          <p className="mt-3 overflow-x-auto text-sm tabular-nums text-accent">
            P₂(x) = {polynomialTemplate('b', input.degreeP2)}
          </p>
          <CoefficientGrid
            letter="b"
            degree={input.degreeP2}
            coeffs={input.coeffsP2}
            onCoeffChange={setCoeffP2}
          />
          <FieldError message={errors.coeffsP2} />
        </div>
      </ExpandSection>

      <ExpandSection
        title="Result"
        open={resultOpen}
        onToggle={() => setResultOpen((v) => !v)}
      >
        <div className={outClass} aria-live="polite">
          {result ? (
            <>
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Product
              </p>
              <p className="mt-2 overflow-x-auto text-sm tabular-nums text-muted-foreground">
                {result.productDisplay}
              </p>
              <p className={`mt-3 overflow-x-auto text-sm ${formulaClass}`}>
                Expanded: {result.expandedBeforeCombine}
              </p>
              <p className="mt-3 overflow-x-auto text-lg font-semibold tabular-nums text-accent sm:text-xl">
                {result.expression}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                {result.degree < 0
                  ? 'Zero polynomial'
                  : `Result degree ${result.degree}`}
              </p>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">
              {incomplete
                ? 'Enter the coefficients!'
                : errors.coeffsP1 || errors.coeffsP2 || errors.form
                  ? errors.coeffsP1 || errors.coeffsP2 || errors.form
                  : 'Fix the highlighted inputs to calculate.'}
            </p>
          )}
        </div>
        {errors.form ? <FieldError message={errors.form} /> : null}
      </ExpandSection>

      {result ? (
        <div className="rounded-lg border border-border bg-white">
          <button
            type="button"
            className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-xs font-medium text-accent"
            aria-expanded={stepsOpen}
            onClick={() => setStepsOpen((v) => !v)}
          >
            <span>Step-by-step solution</span>
            {stepsOpen ? (
              <ChevronUp className="h-3.5 w-3.5" aria-hidden />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" aria-hidden />
            )}
          </button>
          {stepsOpen ? (
            <div className="space-y-2 border-t border-border px-3 py-2 text-xs text-muted-foreground">
              <ol className="space-y-1.5">
                {result.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              {result.productTerms.length > 0 ? (
                <div className="mt-2 space-y-1 border-t border-border pt-2">
                  <p className="font-medium text-accent">Individual products</p>
                  <ul className="space-y-0.5">
                    {result.productTerms.map((t) => (
                      <li key={`${t.fromP1Power}-${t.fromP2Power}-${t.detail}`}>
                        {t.detail}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
