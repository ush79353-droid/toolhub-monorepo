'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import {
  coeffLabel,
  MODEL_NOTE,
  polynomialTemplate,
} from './calculation';
import {
  DEGREE_OPTIONS,
  resizeCoeffs,
  type AddingSubtractingPolynomialsFieldErrors,
  type AddingSubtractingPolynomialsInput,
  type AddingSubtractingPolynomialsResult,
  type PolyOperation,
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
  input: AddingSubtractingPolynomialsInput;
  errors: AddingSubtractingPolynomialsFieldErrors;
  result: AddingSubtractingPolynomialsResult | null;
  incomplete: boolean;
  onChange: (next: AddingSubtractingPolynomialsInput) => void;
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
            htmlFor={`poly-${letter}-${power}`}
          >
            {coeffLabel(letter, power)}
          </label>
          <input
            id={`poly-${letter}-${power}`}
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

export function AddingSubtractingPolynomialsForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [opOpen, setOpOpen] = useState(true);
  const [pOpen, setPOpen] = useState(true);
  const [qOpen, setQOpen] = useState(true);
  const [resultOpen, setResultOpen] = useState(true);
  const [stepsOpen, setStepsOpen] = useState(true);

  const setOperation = (operation: PolyOperation) => {
    onChange({ ...input, operation });
  };

  const setDegreeP = (degreeP: number) => {
    onChange({
      ...input,
      degreeP,
      coeffsP: resizeCoeffs(input.coeffsP, degreeP),
    });
  };

  const setDegreeQ = (degreeQ: number) => {
    onChange({
      ...input,
      degreeQ,
      coeffsQ: resizeCoeffs(input.coeffsQ, degreeQ),
    });
  };

  const setCoeffP = (power: number, value: string) => {
    const coeffsP = resizeCoeffs(input.coeffsP, input.degreeP);
    coeffsP[power] = value;
    onChange({ ...input, coeffsP });
  };

  const setCoeffQ = (power: number, value: string) => {
    const coeffsQ = resizeCoeffs(input.coeffsQ, input.degreeQ);
    coeffsQ[power] = value;
    onChange({ ...input, coeffsQ });
  };

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <ExpandSection
        title="I want to…"
        open={opOpen}
        onToggle={() => setOpOpen((v) => !v)}
      >
        <div className="space-y-2" role="radiogroup" aria-label="Operation">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="radio"
              name="poly-op"
              className="h-4 w-4 accent-primary"
              checked={input.operation === 'add'}
              onChange={() => setOperation('add')}
            />
            Add polynomials
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="radio"
              name="poly-op"
              className="h-4 w-4 accent-primary"
              checked={input.operation === 'subtract'}
              onChange={() => setOperation('subtract')}
            />
            Subtract polynomials
          </label>
        </div>
        <div className={`mt-3 ${formulaClass}`}>
          {input.operation === 'add' ? 'P(x) + Q(x)' : 'P(x) − Q(x)'}
        </div>
      </ExpandSection>

      <ExpandSection
        title="Polynomial P(x)"
        open={pOpen}
        onToggle={() => setPOpen((v) => !v)}
      >
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="poly-degree-p">
            Degree
          </label>
          <select
            id="poly-degree-p"
            className={inputClass}
            value={input.degreeP}
            onChange={(e) => setDegreeP(Number(e.target.value))}
          >
            {DEGREE_OPTIONS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
          <p className="mt-3 overflow-x-auto text-sm tabular-nums text-accent">
            P(x) = {polynomialTemplate('a', input.degreeP)}
          </p>
          <CoefficientGrid
            letter="a"
            degree={input.degreeP}
            coeffs={input.coeffsP}
            onCoeffChange={setCoeffP}
          />
          <FieldError message={errors.coeffsP} />
        </div>
      </ExpandSection>

      <ExpandSection
        title="Polynomial Q(x)"
        open={qOpen}
        onToggle={() => setQOpen((v) => !v)}
      >
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="poly-degree-q">
            Degree
          </label>
          <select
            id="poly-degree-q"
            className={inputClass}
            value={input.degreeQ}
            onChange={(e) => setDegreeQ(Number(e.target.value))}
          >
            {DEGREE_OPTIONS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
          <p className="mt-3 overflow-x-auto text-sm tabular-nums text-accent">
            Q(x) = {polynomialTemplate('b', input.degreeQ)}
          </p>
          <CoefficientGrid
            letter="b"
            degree={input.degreeQ}
            coeffs={input.coeffsQ}
            onCoeffChange={setCoeffQ}
          />
          <FieldError message={errors.coeffsQ} />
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
                {result.operation === 'add'
                  ? 'Addition result'
                  : 'Subtraction result'}
              </p>
              <p className="mt-2 overflow-x-auto text-lg font-semibold tabular-nums text-accent sm:text-xl">
                {result.expression}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                {result.degree < 0
                  ? 'Zero polynomial'
                  : `Degree ${result.degree}`}
              </p>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">
              {incomplete
                ? 'Enter the coefficients!'
                : errors.coeffsP || errors.coeffsQ || errors.form
                  ? errors.coeffsP || errors.coeffsQ || errors.form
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
            <span>How was this calculated?</span>
            {stepsOpen ? (
              <ChevronUp className="h-3.5 w-3.5" aria-hidden />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" aria-hidden />
            )}
          </button>
          {stepsOpen ? (
            <ol className="space-y-1.5 border-t border-border px-3 py-2 text-xs text-muted-foreground">
              {result.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
