'use client';

import { CIRCUMFERENCE_PRESETS, TREE_TYPES } from './presets';
import type {
  TreeBenefitsFieldErrors,
  TreeBenefitsInput,
  TreeBenefitsResult,
} from './types';
import type { CircumferencePresetId, TreeTypeId } from './presets';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center justify-between gap-2 rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: TreeBenefitsInput;
  errors: TreeBenefitsFieldErrors;
  result: TreeBenefitsResult | null;
  onChange: (input: TreeBenefitsInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

function Read({
  label,
  value,
  unit,
}: {
  label: string;
  value: string;
  unit: string;
}) {
  return (
    <div>
      <p className={labelClass}>{label}</p>
      <div className={readClass}>
        <span>{value}</span>
        <span className="text-xs text-muted-foreground">{unit}</span>
      </div>
    </div>
  );
}

export function TreeBenefitsForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<TreeBenefitsInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Measure trunk circumference about 1.35 m (4.43 ft) above ground.
      </p>
      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="tb-type">
            Tree type
          </label>
          <select
            id="tb-type"
            className={selectClass}
            value={input.treeTypeId}
            onChange={(e) =>
              set({ treeTypeId: e.target.value as TreeTypeId })
            }
          >
            {TREE_TYPES.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name}
              </option>
            ))}
          </select>
          <FieldError message={errors.treeTypeId} />
        </div>
        <div>
          <label className={labelClass} htmlFor="tb-circ">
            Circumference
          </label>
          <select
            id="tb-circ"
            className={selectClass}
            value={input.circumferencePresetId}
            onChange={(e) =>
              set({
                circumferencePresetId: e.target.value as CircumferencePresetId,
              })
            }
          >
            {CIRCUMFERENCE_PRESETS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
          <FieldError message={errors.circumferencePresetId} />
        </div>
        {input.circumferencePresetId === 'custom' ? (
          <div>
            <label className={labelClass} htmlFor="tb-custom">
              Custom circumference
            </label>
            <div className={shellClass}>
              <input
                id="tb-custom"
                className={inputClass}
                inputMode="decimal"
                value={input.customCircumferenceCm}
                onChange={(e) =>
                  set({ customCircumferenceCm: e.target.value })
                }
              />
              <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
                cm
              </span>
            </div>
            <FieldError message={errors.customCircumferenceCm} />
          </div>
        ) : null}
        <div>
          <label className={labelClass} htmlFor="tb-n">
            Number of trees
          </label>
          <div className={shellClass}>
            <input
              id="tb-n"
              className={inputClass}
              inputMode="decimal"
              value={input.treeNumber}
              onChange={(e) => set({ treeNumber: e.target.value })}
            />
          </div>
          <FieldError message={errors.treeNumber} />
        </div>
        <div>
          <label className={labelClass} htmlFor="tb-t">
            Period of time
          </label>
          <div className={shellClass}>
            <input
              id="tb-t"
              className={inputClass}
              inputMode="decimal"
              value={input.timeYears}
              onChange={(e) => set({ timeYears: e.target.value })}
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              years
            </span>
          </div>
          <FieldError message={errors.timeYears} />
        </div>
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-medium text-accent">Benefits</p>
        <Read
          label="Carbon"
          value={result ? String(result.carbonKg) : '—'}
          unit="kg"
        />
        <Read
          label="Oxygen"
          value={result ? String(result.oxygenKg) : '—'}
          unit="kg"
        />
        <Read
          label="Stormwater intercepted"
          value={result ? String(result.waterL) : '—'}
          unit="L"
        />
        <Read
          label="Air-conditioner hours offset"
          value={result ? String(result.airConditionerHours) : '—'}
          unit="h"
        />
        <Read
          label="Estimated money value"
          value={result ? String(result.moneyUsd) : '—'}
          unit="USD"
        />
        {result ? (
          <p className="text-sm text-accent">{result.interpretation}</p>
        ) : null}
        <p className="text-xs text-muted-foreground">
          {result?.disclaimer ??
            'Illustrative factors only — not an offset guarantee.'}
        </p>
      </div>
    </div>
  );
}
