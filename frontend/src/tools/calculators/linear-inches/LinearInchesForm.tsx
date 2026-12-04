'use client';

import { reexpressInUnit } from './calculation';
import {
  LENGTH_UNIT_OPTIONS,
  type LengthUnit,
  type LinearInchesFieldErrors,
  type LinearInchesInput,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

interface Props {
  input: LinearInchesInput;
  errors: LinearInchesFieldErrors;
  onChange: (next: LinearInchesInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function formatUnitValue(n: number): string {
  if (!Number.isFinite(n)) return '';
  const r = Math.round(n * 1e6) / 1e6;
  if (Number.isInteger(r)) return String(r);
  return String(r);
}

export function LinearInchesForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<LinearInchesInput>) =>
    onChange({ ...input, ...patch });

  const changeUnit = (
    which: 'length' | 'width' | 'height',
    nextUnit: LengthUnit
  ) => {
    const valueKey = which;
    const unitKey = `${which}Unit` as const;
    const prevUnit = input[unitKey];
    if (prevUnit === nextUnit) return;
    const raw = input[valueKey].trim();
    const n = Number(raw);
    if (raw && Number.isFinite(n)) {
      const converted = reexpressInUnit(n, prevUnit, nextUnit);
      set({
        [valueKey]: formatUnitValue(converted),
        [unitKey]: nextUnit,
      } as Partial<LinearInchesInput>);
    } else {
      set({ [unitKey]: nextUnit } as Partial<LinearInchesInput>);
    }
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      {(
        [
          ['length', 'Length', errors.length],
          ['width', 'Width', errors.width],
          ['height', 'Height (depth)', errors.height],
        ] as const
      ).map(([key, label, err]) => {
        const unitKey = `${key}Unit` as const;
        return (
          <div key={key} className="grid gap-3 sm:grid-cols-[1fr_auto]">
            <div>
              <label className={labelClass} htmlFor={`li-${key}`}>
                {label}
              </label>
              <input
                id={`li-${key}`}
                type="number"
                inputMode="decimal"
                min={0}
                step="any"
                className={inputClass}
                value={input[key]}
                onChange={(e) => set({ [key]: e.target.value })}
                aria-invalid={Boolean(err)}
              />
              <FieldError message={err} />
            </div>
            <div>
              <label className={labelClass} htmlFor={`li-${key}-unit`}>
                Unit
              </label>
              <select
                id={`li-${key}-unit`}
                className={inputClass}
                value={input[unitKey]}
                onChange={(e) =>
                  changeUnit(key, e.target.value as LengthUnit)
                }
              >
                {LENGTH_UNIT_OPTIONS.map((u) => (
                  <option key={u.value} value={u.value}>
                    {u.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        );
      })}
    </div>
  );
}
