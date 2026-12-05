'use client';

import {
  convertInputForSystemSwitch,
  formatNum,
} from './calculation';
import {
  GUIDANCE_NOTE,
  LENGTH_UNITS,
  WEIGHT_UNITS,
  applyUnitSystem,
  type DimensionalWeightInput,
  type DimensionalWeightResult,
  type DwFieldErrors,
  type LengthUnit,
  type UnitSystem,
  type WeightUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';

interface Props {
  input: DimensionalWeightInput;
  errors: DwFieldErrors;
  result: DimensionalWeightResult | null;
  onChange: (next: DimensionalWeightInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-b border-border/50 py-1.5 text-sm last:border-0">
      <span className="text-muted-foreground">{label}</span>
      <span className="tabular-nums font-medium text-accent">{value}</span>
    </div>
  );
}

export function DimensionalWeightForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const patch = (partial: Partial<DimensionalWeightInput>) =>
    onChange({ ...input, ...partial });

  const switchSystem = (next: UnitSystem) => {
    if (next === input.unitSystem) return;
    const L = Number(input.length.trim().replace(/,/g, ''));
    const W = Number(input.width.trim().replace(/,/g, ''));
    const H = Number(input.height.trim().replace(/,/g, ''));
    const Wt = Number(input.actualWeight.trim().replace(/,/g, ''));
    const base = applyUnitSystem(input, next);
    if (
      Number.isFinite(L) &&
      Number.isFinite(W) &&
      Number.isFinite(H) &&
      Number.isFinite(Wt) &&
      L > 0 &&
      W > 0 &&
      H > 0 &&
      Wt >= 0
    ) {
      const conv = convertInputForSystemSwitch({
        length: L,
        width: W,
        height: H,
        fromLengthUnit: input.lengthUnit,
        actualWeight: Wt,
        fromWeightUnit: input.weightUnit,
        toSystem: next,
      });
      onChange({
        ...base,
        length: String(Number(conv.length.toFixed(4))),
        width: String(Number(conv.width.toFixed(4))),
        height: String(Number(conv.height.toFixed(4))),
        lengthUnit: conv.lengthUnit,
        actualWeight: String(Number(conv.actualWeight.toFixed(4))),
        weightUnit: conv.weightUnit,
      });
      return;
    }
    onChange(base);
  };

  const weightLabel = input.unitSystem === 'imperial' ? 'lb' : 'kg';

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          First, choose the units
        </h3>
        <div className="mt-2 space-y-2 text-sm text-accent">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              checked={input.unitSystem === 'metric'}
              onChange={() => switchSystem('metric')}
            />
            cm / kg
          </label>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              checked={input.unitSystem === 'imperial'}
              onChange={() => switchSystem('imperial')}
            />
            in / lb
          </label>
        </div>
        <label className="mt-3 flex items-center gap-2 text-xs text-accent">
          <input
            type="checkbox"
            checked={input.roundUp}
            onChange={(e) => patch({ roundUp: e.target.checked })}
          />
          Round weights up to whole {weightLabel} (common carrier style)
        </label>
      </div>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Measurements</h3>
        <div className="mt-3 space-y-3">
          <div className="grid grid-cols-[1fr_5.5rem] gap-2">
            <div>
              <label className={labelClass} htmlFor="dw-l">
                Length
              </label>
              <input
                id="dw-l"
                className={inputClass}
                value={input.length}
                onChange={(e) => patch({ length: e.target.value })}
                inputMode="decimal"
              />
              <FieldError message={errors.length} />
            </div>
            <div>
              <label className={labelClass} htmlFor="dw-lu">
                Unit
              </label>
              <select
                id="dw-lu"
                className={selectClass}
                value={input.lengthUnit}
                onChange={(e) =>
                  patch({ lengthUnit: e.target.value as LengthUnit })
                }
              >
                {LENGTH_UNITS.map((u) => (
                  <option key={u.value} value={u.value}>
                    {u.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className={labelClass} htmlFor="dw-w">
                Width
              </label>
              <input
                id="dw-w"
                className={inputClass}
                value={input.width}
                onChange={(e) => patch({ width: e.target.value })}
                inputMode="decimal"
              />
              <FieldError message={errors.width} />
            </div>
            <div>
              <label className={labelClass} htmlFor="dw-h">
                Height
              </label>
              <input
                id="dw-h"
                className={inputClass}
                value={input.height}
                onChange={(e) => patch({ height: e.target.value })}
                inputMode="decimal"
              />
              <FieldError message={errors.height} />
            </div>
          </div>
          <div className="grid grid-cols-[1fr_5.5rem] gap-2">
            <div>
              <label className={labelClass} htmlFor="dw-aw">
                Actual weight
              </label>
              <input
                id="dw-aw"
                className={inputClass}
                value={input.actualWeight}
                onChange={(e) => patch({ actualWeight: e.target.value })}
                inputMode="decimal"
              />
              <FieldError message={errors.actualWeight} />
            </div>
            <div>
              <label className={labelClass} htmlFor="dw-wu">
                Unit
              </label>
              <select
                id="dw-wu"
                className={selectClass}
                value={input.weightUnit}
                onChange={(e) =>
                  patch({ weightUnit: e.target.value as WeightUnit })
                }
              >
                {WEIGHT_UNITS.map((u) => (
                  <option key={u.value} value={u.value}>
                    {u.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
          {result ? (
            <div className="text-xs text-muted-foreground">
              Volume: {formatNum(result.volumeCm3, 0)} cm³ ·{' '}
              {formatNum(result.volumeIn3, 1)} in³ ·{' '}
              {formatNum(result.volumeM3, 4)} m³ ·{' '}
              {formatNum(result.volumeFt3, 3)} ft³
            </div>
          ) : null}
        </div>
      </div>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Carrier dimensional factors
        </h3>
        <p className="mt-1 text-xs text-muted-foreground">
          Override illustrative defaults. Factors are not guaranteed current
          carrier policy.
        </p>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          <div>
            <label className={labelClass} htmlFor="dw-ups-f">
              UPS factor
            </label>
            <input
              id="dw-ups-f"
              className={inputClass}
              value={input.upsFactor}
              onChange={(e) => patch({ upsFactor: e.target.value })}
              inputMode="decimal"
            />
            <FieldError message={errors.upsFactor} />
          </div>
          <div>
            <label className={labelClass} htmlFor="dw-fdx-f">
              FedEx factor
            </label>
            <input
              id="dw-fdx-f"
              className={inputClass}
              value={input.fedexFactor}
              onChange={(e) => patch({ fedexFactor: e.target.value })}
              inputMode="decimal"
            />
            <FieldError message={errors.fedexFactor} />
          </div>
          <div>
            <label className={labelClass} htmlFor="dw-usps-f">
              USPS factor
            </label>
            <input
              id="dw-usps-f"
              className={inputClass}
              value={input.uspsFactor}
              onChange={(e) => patch({ uspsFactor: e.target.value })}
              inputMode="decimal"
            />
            <FieldError message={errors.uspsFactor} />
          </div>
        </div>
      </div>

      {result ? (
        <>
          <div className="grid gap-3 sm:grid-cols-3">
            {result.carriers.map((c) => (
              <div key={c.carrierId} className={outClass}>
                <h3 className="text-sm font-semibold text-accent">{c.label}</h3>
                <p className="mt-2 text-2xl font-semibold tabular-nums text-accent">
                  {formatNum(c.billableDisplay)} {weightLabel}
                </p>
                <p className="text-xs text-muted-foreground">Billable</p>
                <div className="mt-2">
                  <Stat
                    label="Factor"
                    value={`${c.factor} (${c.factorUnitLabel})`}
                  />
                  <Stat
                    label="Dimensional"
                    value={
                      c.dimensionalDisplay != null
                        ? `${formatNum(c.dimensionalDisplay)} ${weightLabel}`
                        : 'n/a'
                    }
                  />
                  <Stat
                    label="Actual"
                    value={`${formatNum(c.actualDisplay)} ${weightLabel}`}
                  />
                  <Stat
                    label="Basis"
                    value={
                      c.billableBasis === 'dimensional'
                        ? 'Dimensional (higher)'
                        : c.billableBasis === 'actual'
                          ? 'Actual (higher)'
                          : 'Actual only'
                    }
                  />
                </div>
                <p className="mt-2 text-[11px] leading-snug text-muted-foreground">
                  {c.eligibilityNote}
                </p>
              </div>
            ))}
          </div>

          <div className={sectionClass}>
            <h3 className="text-sm font-semibold text-accent">
              Carrier comparison
            </h3>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full min-w-[28rem] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-border text-left text-xs text-muted-foreground">
                    <th className="py-1.5 pr-2">Carrier</th>
                    <th className="py-1.5 pr-2">Actual</th>
                    <th className="py-1.5 pr-2">Dimensional</th>
                    <th className="py-1.5">Billable</th>
                  </tr>
                </thead>
                <tbody>
                  {result.carriers.map((c) => (
                    <tr key={c.carrierId} className="border-b border-border/60">
                      <td className="py-1.5 pr-2 text-accent">{c.label}</td>
                      <td className="py-1.5 pr-2 tabular-nums">
                        {formatNum(c.actualDisplay)} {weightLabel}
                      </td>
                      <td className="py-1.5 pr-2 tabular-nums">
                        {c.dimensionalDisplay != null
                          ? `${formatNum(c.dimensionalDisplay)} ${weightLabel}`
                          : '—'}
                      </td>
                      <td className="py-1.5 tabular-nums font-medium">
                        {formatNum(c.billableDisplay)} {weightLabel}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}
