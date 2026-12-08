'use client';

import * as React from 'react';
import type {
  WaterPotentialFieldErrors,
  WaterPotentialInput,
  WaterPotentialResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: WaterPotentialInput;
  errors: WaterPotentialFieldErrors;
  result: WaterPotentialResult | null;
  onChange: (input: WaterPotentialInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

function Num({
  id,
  label,
  value,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={id}
          className={inputClass}
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete="off"
        />
        <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
          bar
        </span>
      </div>
    </div>
  );
}

export function WaterPotentialForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const [showMore, setShowMore] = React.useState(false);
  const set = (patch: Partial<WaterPotentialInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <div className={sectionClass}>
        <p className="text-[13px] font-medium text-accent">
          Choose the known components
        </p>
        <Num
          id="wp-o"
          label="Osmotic potential (Ψo)"
          value={input.osmoticBar}
          onChange={(osmoticBar) => set({ osmoticBar })}
        />
        <Num
          id="wp-p"
          label="Pressure potential (Ψp)"
          value={input.pressureBar}
          onChange={(pressureBar) => set({ pressureBar })}
        />
        <Num
          id="wp-g"
          label="Gravitational potential (Ψg)"
          value={input.gravitationalBar}
          onChange={(gravitationalBar) => set({ gravitationalBar })}
        />
      </div>

      <div className={sectionClass}>
        <button
          type="button"
          className="text-[13px] font-medium text-accent underline-offset-2 hover:underline"
          onClick={() => setShowMore((v) => !v)}
          aria-expanded={showMore}
        >
          {showMore ? 'Hide' : 'Show'} additional components
        </button>
        {showMore ? (
          <div className="space-y-3 pt-2">
            <Num
              id="wp-m"
              label="Matric potential (Ψm)"
              value={input.matricBar}
              onChange={(matricBar) => set({ matricBar })}
            />
            <Num
              id="wp-h"
              label="Humidity potential (Ψh)"
              value={input.humidityBar}
              onChange={(humidityBar) => set({ humidityBar })}
            />
            <Num
              id="wp-a"
              label="Atmospheric potential (Ψa)"
              value={input.atmosphericBar}
              onChange={(atmosphericBar) => set({ atmosphericBar })}
            />
          </div>
        ) : null}
      </div>

      <div>
        <p className={labelClass}>Water potential (Ψ)</p>
        <div className={readClass}>
          <span className="flex-1">
            {result ? String(result.totalBar) : '—'}
          </span>
          <span className="text-xs text-muted-foreground">bar</span>
        </div>
      </div>

      {result ? (
        <p className="text-sm text-muted-foreground">{result.interpretation}</p>
      ) : null}
      {errors.form ? <FieldError message={errors.form} /> : null}
      {result ? (
        <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
      ) : null}
    </div>
  );
}
