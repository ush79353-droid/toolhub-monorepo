'use client';

import { ChevronDown, ChevronUp, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { MODEL_NOTE } from './calculation';
import {
  MAX_STAGES,
  MIN_STAGES,
  ordinalLabel,
  type FcpFieldErrors,
  type FcpInput,
  type FcpResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-3.5 py-3 text-sm text-accent';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const groupClass =
  'rounded-lg border border-border bg-white px-3 py-2 text-sm text-accent';

interface Props {
  input: FcpInput;
  errors: FcpFieldErrors;
  result: FcpResult | null;
  incomplete: boolean;
  onChange: (next: FcpInput) => void;
  onAddStage: () => void;
  onRemoveStage: (id: string) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function FundamentalCountingPrincipleForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
  onAddStage,
  onRemoveStage,
}: Props) {
  const [stepsOpen, setStepsOpen] = useState(true);
  const canRemove = input.stages.length > MIN_STAGES;
  const canAdd = input.stages.length < MAX_STAGES;

  return (
    <div className="space-y-4">
      <p className="text-sm text-accent">
        Multiply the number of choices at each successive stage to find the
        total number of possible outcomes.
      </p>
      <div className={formulaClass}>
        <p className="font-medium">N = n₁ × n₂ × ⋯ × nₖ</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Positive whole numbers · independent successive stages
        </p>
      </div>
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <div className="space-y-3">
        {input.stages.map((stage, index) => {
          const err = errors.stages?.[stage.id];
          return (
            <div key={stage.id} className="flex items-start gap-2">
              <div className="min-w-0 flex-1">
                <label className={labelClass} htmlFor={stage.id}>
                  Number of choices for the {ordinalLabel(index)} thing
                </label>
                <input
                  id={stage.id}
                  type="text"
                  inputMode="numeric"
                  className={`${inputClass} ${err ? 'border-rose-400' : ''}`}
                  value={stage.choices}
                  placeholder="Enter a positive whole number"
                  onChange={(e) =>
                    onChange({
                      stages: input.stages.map((s) =>
                        s.id === stage.id
                          ? { ...s, choices: e.target.value }
                          : s,
                      ),
                    })
                  }
                />
                <FieldError message={err} />
              </div>
              {canRemove ? (
                <button
                  type="button"
                  className="mt-8 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border text-muted-foreground hover:bg-muted/50 hover:text-destructive"
                  aria-label={`Remove ${ordinalLabel(index)} stage`}
                  onClick={() => onRemoveStage(stage.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              ) : null}
            </div>
          );
        })}
      </div>

      {canAdd ? (
        <button
          type="button"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
          onClick={onAddStage}
        >
          <Plus className="h-4 w-4" />
          Add another stage
        </button>
      ) : (
        <p className="text-xs text-muted-foreground">
          Maximum of {MAX_STAGES} stages reached.
        </p>
      )}

      {errors.form ? <FieldError message={errors.form} /> : null}

      {incomplete ? (
        <div className={outClass}>
          <p className="text-xs font-medium text-muted-foreground">Result</p>
          <p className="mt-1 text-sm text-accent">Enter some values!</p>
        </div>
      ) : null}

      {result ? (
        <div className="space-y-3">
          <div className={outClass}>
            <p className="text-xs font-medium text-muted-foreground">Result</p>
            <p className="mt-1 text-lg font-semibold tabular-nums text-accent">
              {result.primaryResult}
            </p>
            <p className="mt-2 inline-flex rounded-md bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-800">
              Total outcomes: {result.productGrouped}
            </p>
            <div className="mt-2 space-y-1 text-sm text-accent">
              {result.secondaryLines.map((line) => (
                <p key={line} className="tabular-nums">
                  {line}
                </p>
              ))}
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              {result.explanation}
            </p>
          </div>

          <div className="rounded-xl border border-border">
            <button
              type="button"
              className="flex w-full items-center justify-between px-3.5 py-2.5 text-left text-sm font-medium text-accent"
              onClick={() => setStepsOpen((v) => !v)}
              aria-expanded={stepsOpen}
            >
              Step-by-step calculation
              {stepsOpen ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </button>
            {stepsOpen ? (
              <ol className="space-y-2 border-t border-border px-3.5 py-3 text-sm text-accent">
                {result.steps.map((step, i) => (
                  <li key={i} className={groupClass}>
                    {step}
                  </li>
                ))}
              </ol>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
