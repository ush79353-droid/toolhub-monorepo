'use client';

import * as React from 'react';
import { ITEM_META } from './calculation';
import type {
  ReducePlasticItemId,
  ReduceYourPlasticFieldErrors,
  ReduceYourPlasticInput,
  ReduceYourPlasticResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center justify-between gap-2 rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

const FOOD: { id: ReducePlasticItemId; label: string }[] = [
  { id: 'petBottles', label: 'PET bottles (beverages, condiments, milk, etc.)' },
  { id: 'bags', label: 'Plastic bags' },
  { id: 'yogurt', label: 'Yogurt containers' },
  { id: 'foodWrappers', label: 'Food wrappers' },
];

const BATH: { id: ReducePlasticItemId; label: string }[] = [
  { id: 'cottonSwabs', label: 'Cotton swabs' },
  { id: 'detergent', label: 'Detergent / cleaning bottles' },
  { id: 'bathBottles', label: 'Shampoo / cosmetics bottles' },
  { id: 'refill', label: 'Refill packets' },
  { id: 'toothbrush', label: 'Toothbrushes' },
  { id: 'toothpaste', label: 'Toothpastes' },
];

const DISPOSABLE: { id: ReducePlasticItemId; label: string }[] = [
  { id: 'takeAwayBox', label: 'Take-away plastic box' },
  { id: 'takeAwayCup', label: 'Take-away plastic cup' },
  { id: 'straws', label: 'Straws' },
  { id: 'cutlery', label: 'Disposable cutlery' },
  { id: 'plates', label: 'Plastic plates' },
];

function periodUnit(
  period: (typeof ITEM_META)[ReducePlasticItemId]['period'],
): string {
  switch (period) {
    case 'week':
      return '/week';
    case 'month':
      return '/month';
    case 'halfYear':
      return '/half-year';
    case 'year':
      return '/year';
    case 'kgYear':
      return 'kg/year';
  }
}

interface Props {
  input: ReduceYourPlasticInput;
  errors: ReduceYourPlasticFieldErrors;
  result: ReduceYourPlasticResult | null;
  onChange: (input: ReduceYourPlasticInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

function ItemBlock({
  id,
  label,
  input,
  errors,
  onChange,
}: {
  id: ReducePlasticItemId;
  label: string;
  input: ReduceYourPlasticInput;
  errors: ReduceYourPlasticFieldErrors;
  onChange: (input: ReduceYourPlasticInput) => void;
}) {
  const state = input[id];
  const unit = periodUnit(ITEM_META[id].period);
  const set = (patch: Partial<(typeof input)[ReducePlasticItemId]>) =>
    onChange({ ...input, [id]: { ...state, ...patch } });

  return (
    <div className="space-y-2 rounded-lg border border-border/70 bg-white/60 p-3">
      <label className="inline-flex items-start gap-2 text-sm text-accent">
        <input
          type="checkbox"
          className="mt-1"
          checked={state.enabled}
          onChange={(e) => set({ enabled: e.target.checked })}
        />
        <span>{label}</span>
      </label>
      {state.enabled ? (
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor={`ryp-${id}-cur`}>
              Current
            </label>
            <div className={shellClass}>
              <input
                id={`ryp-${id}-cur`}
                className={inputClass}
                inputMode="decimal"
                value={state.current}
                onChange={(e) => set({ current: e.target.value })}
              />
              <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
                {unit}
              </span>
            </div>
            <FieldError message={errors[`${id}.current`]} />
          </div>
          <div>
            <label className={labelClass} htmlFor={`ryp-${id}-goal`}>
              Goal
            </label>
            <div className={shellClass}>
              <input
                id={`ryp-${id}-goal`}
                className={inputClass}
                inputMode="decimal"
                value={state.goal}
                onChange={(e) => set({ goal: e.target.value })}
              />
              <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
                {unit}
              </span>
            </div>
            <FieldError message={errors[`${id}.goal`]} />
          </div>
        </div>
      ) : null}
    </div>
  );
}

export function ReduceYourPlasticForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const [showBath, setShowBath] = React.useState(false);
  const [showDisp, setShowDisp] = React.useState(false);
  const [showOther, setShowOther] = React.useState(false);

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Select plastic items, enter current and goal usage, then see the impact.
      </p>

      <div className={sectionClass}>
        <p className="text-[13px] font-medium text-accent">
          Food &amp; kitchen needs
        </p>
        {FOOD.map((item) => (
          <ItemBlock
            key={item.id}
            id={item.id}
            label={item.label}
            input={input}
            errors={errors}
            onChange={onChange}
          />
        ))}
      </div>

      <div className={sectionClass}>
        <button
          type="button"
          className="text-xs font-medium text-accent underline-offset-2 hover:underline"
          onClick={() => setShowBath((v) => !v)}
        >
          {showBath ? 'Hide' : 'Show'} bathroom &amp; laundry
        </button>
        {showBath
          ? BATH.map((item) => (
              <ItemBlock
                key={item.id}
                id={item.id}
                label={item.label}
                input={input}
                errors={errors}
                onChange={onChange}
              />
            ))
          : null}
      </div>

      <div className={sectionClass}>
        <button
          type="button"
          className="text-xs font-medium text-accent underline-offset-2 hover:underline"
          onClick={() => setShowDisp((v) => !v)}
        >
          {showDisp ? 'Hide' : 'Show'} disposable containers &amp; packaging
        </button>
        {showDisp
          ? DISPOSABLE.map((item) => (
              <ItemBlock
                key={item.id}
                id={item.id}
                label={item.label}
                input={input}
                errors={errors}
                onChange={onChange}
              />
            ))
          : null}
      </div>

      <div className={sectionClass}>
        <button
          type="button"
          className="text-xs font-medium text-accent underline-offset-2 hover:underline"
          onClick={() => setShowOther((v) => !v)}
        >
          {showOther ? 'Hide' : 'Show'} other
        </button>
        {showOther ? (
          <ItemBlock
            id="other"
            label="Toys, furniture, etc."
            input={input}
            errors={errors}
            onChange={onChange}
          />
        ) : null}
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-medium text-accent">Plastic footprint</p>
        {result ? (
          <>
            <div>
              <p className={labelClass}>Current</p>
              <div className={readClass}>
                <span>{result.beforeKgPerYear}</span>
                <span className="text-xs text-muted-foreground">kg/year</span>
              </div>
            </div>
            <div>
              <p className={labelClass}>Goal</p>
              <div className={readClass}>
                <span>{result.afterKgPerYear}</span>
                <span className="text-xs text-muted-foreground">kg/year</span>
              </div>
            </div>
            <div>
              <p className={labelClass}>Plastic saved</p>
              <div className={readClass}>
                <span>{result.savedKgPerYear}</span>
                <span className="text-xs text-muted-foreground">kg/year</span>
              </div>
            </div>
            <div>
              <p className={labelClass}>Lifetime saved</p>
              <div className={readClass}>
                <span>{result.savedLifetimeKg}</span>
                <span className="text-xs text-muted-foreground">kg</span>
              </div>
            </div>
            <p className="text-sm text-accent">{result.interpretation}</p>
            <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
          </>
        ) : (
          <p className="text-sm text-muted-foreground">
            Fill values above to see habit changes.
          </p>
        )}
        <FieldError message={errors.form} />
      </div>
    </div>
  );
}
