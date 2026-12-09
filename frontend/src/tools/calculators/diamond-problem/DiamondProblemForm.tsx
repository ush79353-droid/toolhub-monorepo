'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { MODE_LABELS, MODEL_NOTE } from './calculation';
import { DiamondDiagram } from './DiamondDiagram';
import {
  type DiamondMode,
  type DiamondProblemFieldErrors,
  type DiamondProblemInput,
  type DiamondProblemResult,
  type KnownSecondary,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-3.5 py-3 text-sm text-accent';

interface Props {
  input: DiamondProblemInput;
  errors: DiamondProblemFieldErrors;
  result: DiamondProblemResult | null;
  incomplete: boolean;
  onChange: (next: DiamondProblemInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function DiamondProblemForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [stepsOpen, setStepsOpen] = useState(true);

  const diagramProduct = result?.noRealSolution
    ? result.formattedProduct
    : (result?.formattedProduct ?? '');
  const diagramA = result?.noRealSolution ? '' : (result?.formattedA ?? '');
  const diagramB = result?.noRealSolution ? '' : (result?.formattedB ?? '');
  const diagramSum = result?.noRealSolution
    ? result.formattedSum
    : (result?.formattedSum ?? '');

  return (
    <div className="space-y-4">
      <DiamondDiagram
        product={diagramProduct}
        factorA={diagramA}
        factorB={diagramB}
        sum={diagramSum}
        highlightFactors={Boolean(result && !result.noRealSolution)}
      />

      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <div>
        <p className="mb-2 text-xs font-medium text-accent">Problem mode</p>
        <div className="flex flex-col gap-2">
          {(Object.keys(MODE_LABELS) as DiamondMode[]).map((mode) => (
            <label
              key={mode}
              className="flex cursor-pointer items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="dp-mode"
                className="accent-primary"
                checked={input.mode === mode}
                onChange={() => onChange({ ...input, mode })}
              />
              {MODE_LABELS[mode]}
            </label>
          ))}
        </div>
      </div>

      {input.mode === 'two-factors' ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="dp-a">
              Factor A
              <InfoTooltip label="Factor A" text="First factor." />
            </label>
            <input
              id="dp-a"
              type="text"
              inputMode="decimal"
              className={`${inputClass} ${errors.factorA ? 'border-rose-400' : ''}`}
              value={input.factorA}
              placeholder="a"
              onChange={(e) =>
                onChange({ ...input, factorA: e.target.value })
              }
            />
            <FieldError message={errors.factorA} />
          </div>
          <div>
            <label className={labelClass} htmlFor="dp-b">
              Factor B
              <InfoTooltip label="Factor B" text="Second factor." />
            </label>
            <input
              id="dp-b"
              type="text"
              inputMode="decimal"
              className={`${inputClass} ${errors.factorB ? 'border-rose-400' : ''}`}
              value={input.factorB}
              placeholder="b"
              onChange={(e) =>
                onChange({ ...input, factorB: e.target.value })
              }
            />
            <FieldError message={errors.factorB} />
          </div>
        </div>
      ) : null}

      {input.mode === 'one-factor' ? (
        <div className="space-y-3">
          <div>
            <label className={labelClass} htmlFor="dp-known">
              Known factor
            </label>
            <input
              id="dp-known"
              type="text"
              inputMode="decimal"
              className={`${inputClass} ${errors.knownFactor ? 'border-rose-400' : ''}`}
              value={input.knownFactor}
              onChange={(e) =>
                onChange({ ...input, knownFactor: e.target.value })
              }
            />
            <FieldError message={errors.knownFactor} />
          </div>
          <div className="flex flex-wrap gap-4">
            <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
              <input
                type="radio"
                name="dp-sec"
                className="accent-primary"
                checked={input.knownSecondary === 'product'}
                onChange={() =>
                  onChange({
                    ...input,
                    knownSecondary: 'product' as KnownSecondary,
                  })
                }
              />
              Given product
            </label>
            <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
              <input
                type="radio"
                name="dp-sec"
                className="accent-primary"
                checked={input.knownSecondary === 'sum'}
                onChange={() =>
                  onChange({
                    ...input,
                    knownSecondary: 'sum' as KnownSecondary,
                  })
                }
              />
              Given sum
            </label>
          </div>
          <div>
            <label className={labelClass} htmlFor="dp-ps">
              {input.knownSecondary === 'product' ? 'Product' : 'Sum'}
            </label>
            <input
              id="dp-ps"
              type="text"
              inputMode="decimal"
              className={`${inputClass} ${errors.productOrSum ? 'border-rose-400' : ''}`}
              value={input.productOrSum}
              onChange={(e) =>
                onChange({ ...input, productOrSum: e.target.value })
              }
            />
            <FieldError message={errors.productOrSum} />
          </div>
        </div>
      ) : null}

      {input.mode === 'product-sum' ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="dp-product">
              Product
            </label>
            <input
              id="dp-product"
              type="text"
              inputMode="decimal"
              className={`${inputClass} ${errors.product ? 'border-rose-400' : ''}`}
              value={input.product}
              onChange={(e) =>
                onChange({ ...input, product: e.target.value })
              }
            />
            <FieldError message={errors.product} />
          </div>
          <div>
            <label className={labelClass} htmlFor="dp-sum">
              Sum
            </label>
            <input
              id="dp-sum"
              type="text"
              inputMode="decimal"
              className={`${inputClass} ${errors.sum ? 'border-rose-400' : ''}`}
              value={input.sum}
              onChange={(e) => onChange({ ...input, sum: e.target.value })}
            />
            <FieldError message={errors.sum} />
          </div>
        </div>
      ) : null}

      <div className={formulaClass}>
        Product = a × b · Sum = a + b
        {input.mode === 'product-sum'
          ? ' · t² − St + P = 0'
          : ''}
      </div>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={outClass} aria-live="polite">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Results
        </p>
        {result ? (
          <div className="mt-2 space-y-2 text-sm text-accent">
            {result.noRealSolution ? (
              <>
                <p className="font-semibold text-destructive">
                  No real-number factor pair
                </p>
                <p>Product = {result.formattedProduct}</p>
                <p>Sum = {result.formattedSum}</p>
                {result.equation ? <p>{result.equation}</p> : null}
                <p>D = {result.discriminant}</p>
              </>
            ) : (
              <>
                <p>
                  Factor A ={' '}
                  <span className="font-semibold tabular-nums">
                    {result.formattedA}
                  </span>
                </p>
                <p>
                  Factor B ={' '}
                  <span className="font-semibold tabular-nums">
                    {result.formattedB}
                  </span>
                </p>
                <p>
                  Product ={' '}
                  <span className="font-semibold tabular-nums">
                    {result.formattedProduct}
                  </span>
                </p>
                <p>
                  Sum ={' '}
                  <span className="font-semibold tabular-nums">
                    {result.formattedSum}
                  </span>
                </p>
                {result.equation ? (
                  <p className="text-xs text-muted-foreground">
                    {result.equation}
                    {result.discriminant != null
                      ? ` · D = ${result.discriminant}`
                      : ''}
                  </p>
                ) : null}
                {result.isRepeated ? (
                  <p className="text-xs text-muted-foreground">
                    Repeated factors
                  </p>
                ) : null}
              </>
            )}
            <p className="text-sm">{result.explanation}</p>
          </div>
        ) : (
          <p className="mt-1 text-sm text-muted-foreground">
            {incomplete
              ? 'Enter the known diamond values to calculate.'
              : 'Fix the highlighted inputs to calculate.'}
          </p>
        )}
      </div>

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
