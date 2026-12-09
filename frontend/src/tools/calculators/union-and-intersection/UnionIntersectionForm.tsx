'use client';

import { ChevronDown, ChevronUp, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { formatSet, MODEL_NOTE, parseSet } from './calculation';
import { VennDiagram } from './VennDiagram';
import {
  MAX_SETS,
  needsMultiSets,
  needsUniversal,
  OPERATION_LABELS,
  type SetOperation,
  type UiFieldErrors,
  type UnionIntersectionInput,
  type UnionIntersectionResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-3.5 py-3 text-sm text-accent';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const groupClass =
  'rounded-lg border border-border bg-white px-3 py-2 text-sm text-accent';
const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-3.5 py-3 text-sm text-accent';

const OPS = Object.keys(OPERATION_LABELS) as SetOperation[];

const OP_PREVIEW: Record<SetOperation, string> = {
  union: 'A ∪ B = {x : x ∈ A or x ∈ B}',
  intersection: 'A ∩ B = {x : x ∈ A and x ∈ B}',
  difference: 'A − B = {x : x ∈ A and x ∉ B}',
  'reverse-difference': 'B − A = {x : x ∈ B and x ∉ A}',
  symmetric: 'A △ B = (A − B) ∪ (B − A)',
  complement: 'Aᶜ = U − A',
  'multi-union': 'A ∪ B ∪ C ∪ …',
  'multi-intersection': 'A ∩ B ∩ C ∩ …',
};

interface Props {
  input: UnionIntersectionInput;
  errors: UiFieldErrors;
  result: UnionIntersectionResult | null;
  incomplete: boolean;
  onChange: (next: UnionIntersectionInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function previewSet(raw: string): string | null {
  if (!raw.trim()) return null;
  return formatSet(parseSet(raw).elements);
}

function setLabel(i: number): string {
  return `Set ${String.fromCharCode(65 + i)}`;
}

export function UnionIntersectionForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [stepsOpen, setStepsOpen] = useState(true);
  const [propsOpen, setPropsOpen] = useState(false);
  const [uOpen, setUOpen] = useState(needsUniversal(input.operation));
  const multi = needsMultiSets(input.operation);
  const showU = needsUniversal(input.operation) || uOpen;

  const visibleCount = needsUniversal(input.operation)
    ? 1
    : multi
      ? Math.max(2, input.sets.length)
      : 2;

  const updateSet = (index: number, value: string) => {
    const next = [...input.sets];
    next[index] = value;
    onChange({ ...input, sets: next });
  };

  const addSet = () => {
    if (input.sets.length >= MAX_SETS) return;
    onChange({ ...input, sets: [...input.sets, ''] });
  };

  const removeSet = (index: number) => {
    if (index < 2 || input.sets.length <= 2) return;
    const next = input.sets.filter((_, i) => i !== index);
    onChange({ ...input, sets: next });
  };

  return (
    <div className="space-y-4">
      <p className="text-sm text-accent">
        Calculate the union and intersection of mathematical sets. Enter your
        sets to find common elements, combined elements, differences, and other
        set operations.
      </p>
      <div className={formulaClass}>
        <p className="font-medium">{OP_PREVIEW[input.operation]}</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Selected: {OPERATION_LABELS[input.operation]}
        </p>
      </div>
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <div>
        <label className={labelClass} htmlFor="ui-op">
          Select set operation
        </label>
        <select
          id="ui-op"
          className={inputClass}
          value={input.operation}
          onChange={(e) => {
            const op = e.target.value as SetOperation;
            let sets = [...input.sets];
            if (needsMultiSets(op) && sets.length < 3) {
              while (sets.length < 3) sets.push('');
            }
            if (!needsMultiSets(op) && !needsUniversal(op) && sets.length < 2) {
              sets = [sets[0] ?? '', sets[1] ?? ''];
            }
            onChange({ ...input, operation: op, sets });
            if (needsUniversal(op)) setUOpen(true);
          }}
        >
          {OPS.map((op) => (
            <option key={op} value={op}>
              {OPERATION_LABELS[op]}
            </option>
          ))}
        </select>
      </div>

      {Array.from({ length: visibleCount }, (_, i) => {
        const raw = input.sets[i] ?? '';
        const preview = previewSet(raw);
        return (
          <div key={i}>
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <label className={labelClass} htmlFor={`ui-set-${i}`}>
                {setLabel(i)}
              </label>
              {multi && i >= 2 ? (
                <button
                  type="button"
                  className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-destructive"
                  onClick={() => removeSet(i)}
                  aria-label={`Remove ${setLabel(i)}`}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Remove
                </button>
              ) : null}
            </div>
            <input
              id={`ui-set-${i}`}
              type="text"
              className={`${inputClass} ${errors.sets ? 'border-rose-400' : ''}`}
              value={raw}
              placeholder="Enter elements separated by commas"
              onChange={(e) => updateSet(i, e.target.value)}
            />
            {preview ? (
              <p className="mt-1 text-xs tabular-nums text-muted-foreground">
                {String.fromCharCode(65 + i)} = {preview}
              </p>
            ) : (
              <p className="mt-1 text-xs text-muted-foreground">
                {String.fromCharCode(65 + i)} = {'{ }'}
              </p>
            )}
          </div>
        );
      })}
      <FieldError message={errors.sets} />

      {multi && input.sets.length < MAX_SETS ? (
        <button
          type="button"
          onClick={addSet}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-border bg-white px-3 text-sm font-medium text-accent hover:bg-muted/40"
        >
          <Plus className="h-4 w-4" />
          Add another set
        </button>
      ) : null}

      <div className="rounded-xl border border-border">
        <button
          type="button"
          className="flex w-full items-center justify-between px-3.5 py-2.5 text-left text-sm font-medium text-accent"
          onClick={() => setUOpen((v) => !v)}
          aria-expanded={showU}
        >
          Universal set (U)
          {uOpen || needsUniversal(input.operation) ? (
            <ChevronUp className="h-4 w-4" />
          ) : (
            <ChevronDown className="h-4 w-4" />
          )}
        </button>
        {showU ? (
          <div className="border-t border-border px-3.5 py-3">
            <p className="mb-2 text-xs text-muted-foreground">
              Enter the universal set to calculate complements. U must contain
              every element of the sets you complement.
            </p>
            <label className={labelClass} htmlFor="ui-u">
              U = {'{ }'}
            </label>
            <input
              id="ui-u"
              type="text"
              className={`${inputClass} ${errors.universal ? 'border-rose-400' : ''}`}
              value={input.universal}
              placeholder="Enter universal set elements separated by commas"
              onChange={(e) =>
                onChange({ ...input, universal: e.target.value })
              }
            />
            {previewSet(input.universal) ? (
              <p className="mt-1 text-xs tabular-nums text-muted-foreground">
                U = {previewSet(input.universal)}
              </p>
            ) : null}
            <FieldError message={errors.universal} />
          </div>
        ) : null}
      </div>

      {errors.form ? <FieldError message={errors.form} /> : null}

      {incomplete ? (
        <p className="text-sm text-muted-foreground">
          Enter the required sets to calculate.
        </p>
      ) : null}

      {result ? (
        <div className="space-y-3">
          <div className={outClass}>
            <p className="text-xs font-medium text-muted-foreground">Result</p>
            <p className="mt-1 text-sm font-medium text-accent">
              Set operation: {result.operationLabel}
            </p>
            <p className="mt-2 text-lg font-semibold tabular-nums text-accent">
              {result.primaryResult}
            </p>
            <div className="mt-3 grid gap-1 text-sm text-accent sm:grid-cols-2">
              {result.formattedSets.map((s, i) => (
                <p key={i} className="tabular-nums">
                  |{String.fromCharCode(65 + i)}| ={' '}
                  {result.setCardinalities[i]} · {s}
                </p>
              ))}
              <p className="tabular-nums">
                |result| = {result.resultCardinality}
              </p>
              {result.formattedSets.length >= 2 ? (
                <>
                  <p className="tabular-nums">
                    |A ∩ B| = {result.intersectionAB.length}
                  </p>
                  <p className="tabular-nums">
                    |A ∪ B| = {result.unionAB.length}
                  </p>
                </>
              ) : null}
            </div>
            {result.inclusionCheck ? (
              <p className={`mt-3 ${calloutClass}`}>{result.inclusionCheck}</p>
            ) : null}
            {result.resultCardinality === 0 ? (
              <p className="mt-2 text-sm text-muted-foreground">
                Empty result (∅) — no elements satisfy this operation.
              </p>
            ) : null}
          </div>

          <VennDiagram result={result} />

          <div className="rounded-xl border border-border">
            <button
              type="button"
              className="flex w-full items-center justify-between px-3.5 py-2.5 text-left text-sm font-medium text-accent"
              onClick={() => setStepsOpen((v) => !v)}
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
              <ol className="space-y-2 border-t border-border px-3.5 py-3 text-sm text-accent">
                {result.steps.map((step, i) => (
                  <li key={i} className={groupClass}>
                    {step}
                  </li>
                ))}
              </ol>
            ) : null}
          </div>

          <div className={formulaClass}>
            <p className="font-medium">Cardinality of sets</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Cardinality is the number of distinct elements in a set.
            </p>
            {result.formattedSets.length >= 2 ? (
              <p className="mt-2 tabular-nums">
                |A ∪ B| = |A| + |B| − |A ∩ B| = {result.setCardinalities[0]} +{' '}
                {result.setCardinalities[1]} − {result.intersectionAB.length} ={' '}
                {result.unionAB.length}
              </p>
            ) : null}
          </div>

          <div className="rounded-xl border border-border">
            <button
              type="button"
              className="flex w-full items-center justify-between px-3.5 py-2.5 text-left text-sm font-medium text-accent"
              onClick={() => setPropsOpen((v) => !v)}
              aria-expanded={propsOpen}
            >
              Properties of union and intersection
              {propsOpen ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </button>
            {propsOpen ? (
              <div className="space-y-2 border-t border-border px-3.5 py-3 text-sm text-accent">
                <p>
                  Commutative: A ∪ B = B ∪ A · A ∩ B = B ∩ A
                </p>
                <p>
                  Associative: (A ∪ B) ∪ C = A ∪ (B ∪ C)
                </p>
                <p>
                  Distributive: A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)
                </p>
                <p>
                  Identity: A ∪ ∅ = A · A ∩ U = A
                </p>
                <p>
                  Idempotent: A ∪ A = A · A ∩ A = A
                </p>
                <p>
                  De Morgan: (A ∪ B)ᶜ = Aᶜ ∩ Bᶜ · (A ∩ B)ᶜ = Aᶜ ∪ Bᶜ
                </p>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
