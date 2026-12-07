'use client';

import {
  convertLength,
  formatLength,
  ordinalFret,
} from './calculation';
import {
  GUIDANCE_NOTE,
  LENGTH_UNITS,
  SCALE_PRESETS,
  type FretFieldErrors,
  type FretInput,
  type FretResult,
  type LengthUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  input: FretInput;
  errors: FretFieldErrors;
  result: FretResult | null;
  detailsOpen: boolean;
  onChange: (next: FretInput) => void;
  onDetailsOpenChange: (open: boolean) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function FretForm({
  input,
  errors,
  result,
  detailsOpen,
  onChange,
  onDetailsOpenChange,
}: Props) {
  const patch = (partial: Partial<FretInput>) => {
    onChange({ ...input, ...partial });
  };

  const changeUnit = (nextUnit: LengthUnit) => {
    const n = Number(input.scaleLength.trim());
    if (Number.isFinite(n) && n > 0 && input.unit !== nextUnit) {
      const converted = convertLength(n, input.unit, nextUnit);
      const decimals = nextUnit === 'mm' ? 2 : 3;
      patch({
        unit: nextUnit,
        scaleLength: String(Number(converted.toFixed(decimals))),
      });
      return;
    }
    patch({ unit: nextUnit });
  };

  const applyPresetInches = (inches: number) => {
    const value =
      input.unit === 'in'
        ? inches
        : convertLength(inches, 'in', input.unit);
    const decimals = input.unit === 'mm' ? 2 : 3;
    patch({ scaleLength: String(Number(value.toFixed(decimals))) });
  };

  const unitShort =
    LENGTH_UNITS.find((u) => u.id === input.unit)?.short ?? input.unit;

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={`${sectionClass} space-y-3`}>
        <h3 className="text-sm font-semibold text-accent">Scale length</h3>
        <div>
          <label className={labelClass} htmlFor="fret-scale">
            Scale length
          </label>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_8.5rem]">
            <input
              id="fret-scale"
              className={inputClass}
              inputMode="decimal"
              value={input.scaleLength}
              onChange={(e) => patch({ scaleLength: e.target.value })}
              aria-invalid={Boolean(errors.scaleLength)}
            />
            <select
              id="fret-unit"
              className={selectClass}
              value={input.unit}
              onChange={(e) => changeUnit(e.target.value as LengthUnit)}
              aria-label="Measurement unit"
            >
              {LENGTH_UNITS.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
          <FieldError message={errors.scaleLength} />
        </div>
        <div>
          <p className="mb-1.5 text-[13px] font-medium text-accent">
            Common scales
          </p>
          <div className="flex flex-wrap gap-1.5">
            {SCALE_PRESETS.map((p) => (
              <button
                key={p.inches}
                type="button"
                className="rounded-lg border border-border bg-white px-2.5 py-1.5 text-xs text-accent hover:bg-primary/5"
                onClick={() => applyPresetInches(p.inches)}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className={`${sectionClass} space-y-3`}>
        <h3 className="text-sm font-semibold text-accent">
          Distances of frets from the nut
        </h3>
        {result ? (
          <div className="max-h-[28rem] space-y-2 overflow-y-auto pr-1">
            {result.frets.map((row) => (
              <div
                key={row.fret}
                className="grid grid-cols-[6.5rem_1fr] items-center gap-2"
              >
                <label
                  className="text-[13px] font-medium text-accent"
                  htmlFor={`fret-out-${row.fret}`}
                >
                  {ordinalFret(row.fret)} fret
                </label>
                <div className="relative">
                  <input
                    id={`fret-out-${row.fret}`}
                    className={`${inputClass} bg-muted/20 pr-10`}
                    readOnly
                    value={row.fromNut.toFixed(
                      input.unit === 'mm' ? 2 : 3
                    )}
                    aria-label={`${ordinalFret(row.fret)} fret distance from nut`}
                  />
                  <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
                    {unitShort}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-muted-foreground">
            Enter a valid scale length to see fret distances.
          </p>
        )}
      </div>

      {result ? (
        <div className={outClass}>
          <button
            type="button"
            className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
            onClick={() => onDetailsOpenChange(!detailsOpen)}
            aria-expanded={detailsOpen}
          >
            <span>Detailed spacing & remaining length</span>
            <span className="text-xs font-normal text-muted-foreground">
              {detailsOpen ? 'Hide' : 'Show'}
            </span>
          </button>
          {detailsOpen ? (
            <div className="mt-3 overflow-x-auto">
              <table className="min-w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-border text-muted-foreground">
                    <th className="py-1.5 pr-2 font-medium">Fret</th>
                    <th className="py-1.5 pr-2 font-medium">From nut</th>
                    <th className="py-1.5 pr-2 font-medium">Spacing</th>
                    <th className="py-1.5 font-medium">Remaining</th>
                  </tr>
                </thead>
                <tbody>
                  {result.frets.map((row) => (
                    <tr key={row.fret} className="border-b border-border/60">
                      <td className="py-1.5 pr-2 text-accent">{row.fret}</td>
                      <td className="py-1.5 pr-2 tabular-nums text-accent">
                        {row.fromNutLabel}
                      </td>
                      <td className="py-1.5 pr-2 tabular-nums text-accent">
                        {row.spacingLabel}
                      </td>
                      <td className="py-1.5 tabular-nums text-accent">
                        {row.remainingLabel}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="mt-2 text-xs text-muted-foreground">
              Scale {formatLength(result.scaleLength, result.unit)} ·{' '}
              {result.fretCount} frets · 12th fret at{' '}
              {result.frets.find((f) => f.fret === 12)?.fromNutLabel ?? '—'}
            </p>
          )}
        </div>
      ) : null}
    </div>
  );
}
