'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { formatNum, MODEL_NOTE, OP_LABELS, OP_SYMBOL } from './calculation';
import { QuadraticInequalityGraph } from './QuadraticInequalityGraph';
import {
  type GraphingQuadraticInequalitiesInput,
  type GraphingQuadraticInequalitiesResult,
  type GqiFieldErrors,
  type InequalityOp,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-3.5 py-3 text-sm text-accent';

const OPS: InequalityOp[] = ['gt', 'gte', 'lt', 'lte'];

interface Props {
  input: GraphingQuadraticInequalitiesInput;
  errors: GqiFieldErrors;
  result: GraphingQuadraticInequalitiesResult | null;
  incomplete: boolean;
  onChange: (next: GraphingQuadraticInequalitiesInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function GraphingQuadraticInequalitiesForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [stepsOpen, setStepsOpen] = useState(true);

  return (
    <div className="space-y-4">
      <div className={formulaClass}>
        <p className="font-medium">
          {result?.inequalityDisplay ??
            'Enter a, b, c to preview ax² + bx + c ⊕ 0'}
        </p>
      </div>
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div>
          <label className={labelClass} htmlFor="gqi-a">
            Coefficient a
            <InfoTooltip label="a" text="Leading coefficient. Must be nonzero." />
          </label>
          <input
            id="gqi-a"
            type="text"
            inputMode="decimal"
            className={`${inputClass} ${errors.a ? 'border-rose-400' : ''}`}
            value={input.a}
            placeholder="1"
            onChange={(e) => onChange({ ...input, a: e.target.value })}
          />
          <FieldError message={errors.a} />
        </div>
        <div>
          <label className={labelClass} htmlFor="gqi-b">
            Coefficient b
            <InfoTooltip label="b" text="Linear coefficient of x." />
          </label>
          <input
            id="gqi-b"
            type="text"
            inputMode="decimal"
            className={`${inputClass} ${errors.b ? 'border-rose-400' : ''}`}
            value={input.b}
            placeholder="-5"
            onChange={(e) => onChange({ ...input, b: e.target.value })}
          />
          <FieldError message={errors.b} />
        </div>
        <div>
          <label className={labelClass} htmlFor="gqi-c">
            Coefficient c
            <InfoTooltip label="c" text="Constant term." />
          </label>
          <input
            id="gqi-c"
            type="text"
            inputMode="decimal"
            className={`${inputClass} ${errors.c ? 'border-rose-400' : ''}`}
            value={input.c}
            placeholder="6"
            onChange={(e) => onChange({ ...input, c: e.target.value })}
          />
          <FieldError message={errors.c} />
        </div>
      </div>

      <div>
        <p className="mb-2 text-xs font-medium text-accent">Inequality</p>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {OPS.map((op) => (
            <label
              key={op}
              className="flex cursor-pointer items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="gqi-op"
                className="accent-primary"
                checked={input.op === op}
                onChange={() => onChange({ ...input, op })}
              />
              {OP_LABELS[op]}
            </label>
          ))}
        </div>
      </div>

      <QuadraticInequalityGraph result={result} />

      {incomplete ? (
        <p className="text-sm text-muted-foreground">
          Enter all three coefficients to solve and graph.
        </p>
      ) : null}

      {errors.form ? <FieldError message={errors.form} /> : null}

      {result ? (
        <div className="space-y-3">
          <div className={outClass}>
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Solution (interval notation)
            </p>
            <p className="mt-1 text-lg font-semibold tabular-nums text-accent">
              {result.intervalNotation}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {result.explanation}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <div className="rounded-xl border border-border px-3.5 py-3 text-sm">
              <p className="text-xs text-muted-foreground">Discriminant Δ</p>
              <p className="font-medium tabular-nums text-accent">
                {formatNum(result.discriminant)}
              </p>
            </div>
            <div className="rounded-xl border border-border px-3.5 py-3 text-sm">
              <p className="text-xs text-muted-foreground">Parabola</p>
              <p className="font-medium text-accent">
                {result.opensUp ? 'Opens upward (a &gt; 0)' : 'Opens downward (a &lt; 0)'}
              </p>
            </div>
            <div className="rounded-xl border border-border px-3.5 py-3 text-sm">
              <p className="text-xs text-muted-foreground">Roots</p>
              <p className="font-medium tabular-nums text-accent">
                {result.roots.length
                  ? result.rootLabels.join(', ')
                  : 'None (complex)'}
              </p>
            </div>
            <div className="rounded-xl border border-border px-3.5 py-3 text-sm">
              <p className="text-xs text-muted-foreground">Vertex</p>
              <p className="font-medium tabular-nums text-accent">
                ({formatNum(result.vertexX)}, {formatNum(result.vertexY)})
              </p>
            </div>
          </div>

          <div>
            <button
              type="button"
              className="flex w-full items-center justify-between rounded-lg border border-border px-3 py-2 text-sm font-medium text-accent"
              onClick={() => setStepsOpen((o) => !o)}
              aria-expanded={stepsOpen}
            >
              Step-by-step solution
              {stepsOpen ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </button>
            {stepsOpen ? (
              <ol className="mt-2 list-decimal space-y-1.5 rounded-xl border border-border bg-muted/20 px-5 py-3 text-sm text-accent">
                {result.steps.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ol>
            ) : null}
          </div>
        </div>
      ) : null}

      {!result && !incomplete && Object.keys(errors).length === 0 ? null : null}

      <p className="text-[11px] text-muted-foreground">
        Operator symbols: {OPS.map((o) => OP_SYMBOL[o]).join(' · ')}
      </p>
    </div>
  );
}
