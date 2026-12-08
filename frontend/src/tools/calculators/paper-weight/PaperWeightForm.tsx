'use client';

import { Button } from '@/components/ui/button';
import {
  applyGsmCategory,
  applyPaperSize,
} from './calculation';
import {
  BASIS_GRADES,
  GSM_CATEGORIES,
  PAPER_SIZES,
  QUANTITY_PRESETS,
  type BasisGradeId,
  type GsmCategoryId,
  type MeasureMethod,
  type PaperSizeId,
  type PaperWeightFieldErrors,
  type PaperWeightInput,
  type PaperWeightResult,
} from './types';
import {
  LENGTH_OPTIONS,
  WEIGHT_OPTIONS,
  convertLength,
  formatNum,
  type LengthUnit,
  type WeightUnit,
} from './units';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass = inputClass;
const panelClass =
  'space-y-4 rounded-xl border border-border bg-muted/35 p-4 sm:p-5';
const sectionTitle = 'text-sm font-semibold text-sky-800';
const btnGreen = 'bg-emerald-600 text-white hover:bg-emerald-700';

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

interface Props {
  input: PaperWeightInput;
  errors: PaperWeightFieldErrors;
  result: PaperWeightResult | null;
  onChange: (next: PaperWeightInput) => void;
  onCalculate: () => void;
  onClear: () => void;
}

export function PaperWeightForm({
  input,
  errors,
  result,
  onChange,
  onCalculate,
  onClear,
}: Props) {
  const set = (patch: Partial<PaperWeightInput>) =>
    onChange({ ...input, ...patch });

  const changeDimUnit = (nextUnit: LengthUnit) => {
    const w = Number(input.width);
    const h = Number(input.height);
    if (
      input.paperSize === 'Custom' &&
      Number.isFinite(w) &&
      Number.isFinite(h) &&
      w > 0 &&
      h > 0
    ) {
      set({
        dimUnit: nextUnit,
        width: formatNum(convertLength(w, input.dimUnit, nextUnit), 6),
        height: formatNum(convertLength(h, input.dimUnit, nextUnit), 6),
      });
    } else {
      set({ dimUnit: nextUnit });
    }
  };

  return (
    <div className="space-y-4">
      {/* A — Paper weight reference */}
      <div className={panelClass}>
        <h3 className={sectionTitle}>Paper Weight Reference</h3>
        <fieldset>
          <legend className={labelClass}>Measurement method</legend>
          <div className="flex flex-col gap-2 text-sm text-accent">
            {(
              [
                ['gsm', 'GSM (grams per square meter)'],
                ['basis', 'Basis Weight'],
                ['customGsm', 'Custom GSM'],
              ] as const
            ).map(([id, label]) => (
              <label key={id} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="pw-method"
                  checked={input.method === id}
                  onChange={() => set({ method: id as MeasureMethod })}
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>

        {input.method === 'basis' ? (
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="pw-grade">
                Paper grade
              </label>
              <select
                id="pw-grade"
                className={selectClass}
                value={input.basisGrade}
                onChange={(e) => {
                  const basisGrade = e.target.value as BasisGradeId;
                  const g = BASIS_GRADES.find((x) => x.id === basisGrade);
                  set({
                    basisGrade,
                    basisLb: g ? String(g.defaultBasisLb) : input.basisLb,
                  });
                }}
              >
                {BASIS_GRADES.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.label} ({g.parentSize})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="pw-basis">
                Basis weight (lb / 500 sheets)
              </label>
              <input
                id="pw-basis"
                className={inputClass}
                inputMode="decimal"
                value={input.basisLb}
                onChange={(e) => set({ basisLb: e.target.value })}
              />
              <FieldError message={errors.basisLb} />
              <p className="mt-1 text-[11px] text-muted-foreground">
                {
                  BASIS_GRADES.find((g) => g.id === input.basisGrade)
                    ?.note
                }
              </p>
            </div>
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="pw-cat">
                Paper category
              </label>
              <select
                id="pw-cat"
                className={selectClass}
                value={
                  input.method === 'customGsm' ? 'custom' : input.gsmCategory
                }
                onChange={(e) =>
                  onChange(
                    applyGsmCategory(input, e.target.value as GsmCategoryId),
                  )
                }
              >
                {GSM_CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                    {c.gsm != null ? ` (${c.gsm} GSM)` : ''}
                  </option>
                ))}
              </select>
            </div>
            {(input.method === 'customGsm' ||
              input.gsmCategory === 'custom') && (
              <div>
                <label className={labelClass} htmlFor="pw-gsm">
                  Custom GSM
                </label>
                <input
                  id="pw-gsm"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.customGsm}
                  onChange={(e) =>
                    set({
                      customGsm: e.target.value,
                      method: 'customGsm',
                      gsmCategory: 'custom',
                    })
                  }
                />
                <FieldError message={errors.gsm} />
              </div>
            )}
          </div>
        )}
        <p className="text-[11px] text-muted-foreground">
          GSM presets are configurable reference values—not universal mill
          standards.
        </p>
      </div>

      {/* B — Size */}
      <div className={panelClass}>
        <h3 className={sectionTitle}>Select or Input the Size of the Paper</h3>
        <div>
          <label className={labelClass} htmlFor="pw-size">
            Paper size
          </label>
          <select
            id="pw-size"
            className={selectClass}
            value={input.paperSize}
            onChange={(e) =>
              onChange(applyPaperSize(input, e.target.value as PaperSizeId))
            }
          >
            {PAPER_SIZES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
                {s.id !== 'Custom'
                  ? ` (${s.width}×${s.height} ${s.unit})`
                  : ''}
              </option>
            ))}
          </select>
        </div>

        {input.paperSize === 'Custom' ? (
          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label className={labelClass} htmlFor="pw-w">
                Width
              </label>
              <input
                id="pw-w"
                className={inputClass}
                inputMode="decimal"
                value={input.width}
                onChange={(e) => set({ width: e.target.value })}
              />
              <FieldError message={errors.width} />
            </div>
            <div>
              <label className={labelClass} htmlFor="pw-h">
                Height
              </label>
              <input
                id="pw-h"
                className={inputClass}
                inputMode="decimal"
                value={input.height}
                onChange={(e) => set({ height: e.target.value })}
              />
              <FieldError message={errors.height} />
            </div>
            <div>
              <label className={labelClass} htmlFor="pw-du">
                Unit
              </label>
              <select
                id="pw-du"
                className={selectClass}
                value={input.dimUnit}
                onChange={(e) =>
                  changeDimUnit(e.target.value as LengthUnit)
                }
              >
                {LENGTH_OPTIONS.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        ) : null}

        <div>
          <label className={labelClass} htmlFor="pw-qty">
            Paper quantity
          </label>
          <input
            id="pw-qty"
            className={inputClass}
            inputMode="numeric"
            value={input.quantity}
            onChange={(e) => set({ quantity: e.target.value })}
          />
          <div className="mt-2 flex flex-wrap gap-1.5">
            {QUANTITY_PRESETS.map((q) => (
              <button
                key={q}
                type="button"
                className={`h-8 rounded-lg border px-2.5 text-xs ${
                  Number(input.quantity) === q
                    ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                    : 'border-border bg-white text-accent'
                }`}
                onClick={() => set({ quantity: String(q) })}
              >
                {q === 1 ? '1 sheet' : `${q.toLocaleString()} sheets`}
              </button>
            ))}
          </div>
          <FieldError message={errors.quantity} />
        </div>
      </div>

      {/* C — Output */}
      <div className={panelClass}>
        <h3 className={sectionTitle}>Output Values</h3>
        <div>
          <label className={labelClass} htmlFor="pw-out">
            Weight unit
          </label>
          <select
            id="pw-out"
            className={selectClass}
            value={input.outputUnit}
            onChange={(e) =>
              set({ outputUnit: e.target.value as WeightUnit })
            }
          >
            {WEIGHT_OPTIONS.map((o) => (
              <option key={o.id} value={o.id}>
                {o.label}
              </option>
            ))}
          </select>
        </div>

        <FieldError message={errors.form} />
        <div className="flex flex-wrap gap-2">
          <Button type="button" className={btnGreen} onClick={onCalculate}>
            Calculate
          </Button>
          <Button type="button" variant="outline" onClick={onClear}>
            Clear
          </Button>
        </div>

        {result ? (
          <div
            className="rounded-xl border border-border bg-brand-softTeal/40 px-4 py-4"
            aria-live="polite"
          >
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Total paper weight
            </p>
            <p className="mt-1 text-2xl font-semibold text-accent">
              {result.totalWeightFormatted}
            </p>
            <p className="text-sm text-muted-foreground">
              {result.totalKgFormatted}
            </p>
            <dl className="mt-3 grid gap-1.5 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-muted-foreground">Weight per sheet</dt>
                <dd className="font-medium text-accent">
                  {result.sheetWeightFormatted}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">GSM</dt>
                <dd className="font-medium text-accent">
                  {formatNum(result.gsm, 4)} g/m²
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Paper size</dt>
                <dd className="font-medium text-accent">
                  {result.paperSizeLabel}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Quantity</dt>
                <dd className="font-medium text-accent">
                  {result.quantity} sheets
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-muted-foreground">Area</dt>
                <dd className="font-medium text-accent">
                  {formatNum(result.areaM2, 6)} m²
                </dd>
              </div>
            </dl>
            <p className="mt-2 text-[11px] text-muted-foreground">
              {result.gsmSource}
            </p>
            <pre className="mt-3 whitespace-pre-wrap text-xs text-muted-foreground">
              {result.formulaBreakdown}
            </pre>
          </div>
        ) : null}
      </div>
    </div>
  );
}
