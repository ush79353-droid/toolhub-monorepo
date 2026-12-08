'use client';

import { Button } from '@/components/ui/button';
import { formatThickness, kgToLb } from './calculation';
import type {
  AquariumGlassInput,
  AquariumGlassResult,
  FieldErrors,
  GlassType,
  LengthUnit,
} from './types';
import { LENGTH_OPTIONS, formatNum } from './units';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass = inputClass;
const panelClass =
  'space-y-4 rounded-xl border border-border bg-muted/35 p-4 sm:p-5';
const outClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const btnGreen = 'bg-emerald-600 text-white hover:bg-emerald-700';
const h2 = 'text-base font-semibold text-sky-800';

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function DimField({
  id,
  label,
  value,
  unit,
  onValue,
  onUnit,
  error,
}: {
  id: string;
  label: string;
  value: string;
  unit: LengthUnit;
  onValue: (v: string) => void;
  onUnit: (u: LengthUnit) => void;
  error?: string;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <div className="flex gap-2">
        <input
          id={id}
          className={inputClass}
          inputMode="decimal"
          value={value}
          onChange={(e) => onValue(e.target.value)}
        />
        <select
          className={`${selectClass} w-[4.5rem] shrink-0`}
          value={unit}
          aria-label={`${label} unit`}
          onChange={(e) => onUnit(e.target.value as LengthUnit)}
        >
          {LENGTH_OPTIONS.map((o) => (
            <option key={o.id} value={o.id}>
              {o.label}
            </option>
          ))}
        </select>
      </div>
      <FieldError message={error} />
    </div>
  );
}

function statusClass(status: string): string {
  if (status === 'warning') return 'border-amber-500/40 bg-amber-50 text-amber-950';
  if (status === 'caution') return 'border-sky-500/30 bg-sky-50 text-sky-950';
  return outClass;
}

const GLASS_HELP: Record<GlassType, string> = {
  annealed:
    'Standard float glass. Breaks into shards; design uses lower characteristic tensile strength.',
  tempered:
    'Heat-strengthened for higher tensile capacity; still verify edges, holes, and thermal stress.',
  laminated:
    'Layers with interlayer. Conservatively modeled like annealed here — fabricator data required.',
  custom: 'Enter your own characteristic tensile strength in MPa.',
};

export function AquariumDetailsModule({
  input,
  errors,
  onChange,
  onCalculate,
  onClear,
  onReset,
}: {
  input: AquariumGlassInput;
  errors: FieldErrors;
  onChange: (next: AquariumGlassInput) => void;
  onCalculate: () => void;
  onClear: () => void;
  onReset: () => void;
}) {
  const set = (patch: Partial<AquariumGlassInput>) =>
    onChange({ ...input, ...patch });

  return (
    <section className="space-y-3">
      <h2 className={h2}>Aquarium Details</h2>
      <p className="text-sm text-muted-foreground">
        Enter outer tank dimensions (or water-box size), safety factor, and glass
        type. Defaults are illustrative only.
      </p>
      <div className={panelClass}>
        <div className="grid gap-3 sm:grid-cols-3">
          <DimField
            id="aq-l"
            label="Length"
            value={input.length}
            unit={input.lengthUnit}
            onValue={(v) => set({ length: v })}
            onUnit={(u) => set({ lengthUnit: u })}
            error={errors.length}
          />
          <DimField
            id="aq-w"
            label="Width"
            value={input.width}
            unit={input.widthUnit}
            onValue={(v) => set({ width: v })}
            onUnit={(u) => set({ widthUnit: u })}
            error={errors.width}
          />
          <DimField
            id="aq-h"
            label="Height"
            value={input.height}
            unit={input.heightUnit}
            onValue={(v) => set({ height: v })}
            onUnit={(u) => set({ heightUnit: u })}
            error={errors.height}
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <DimField
            id="aq-depth"
            label="Water depth (optional)"
            value={input.waterDepth}
            unit={input.waterDepthUnit}
            onValue={(v) => set({ waterDepth: v })}
            onUnit={(u) => set({ waterDepthUnit: u })}
            error={errors.waterDepth}
          />
          <div>
            <label className={labelClass} htmlFor="aq-sf">
              Safety Factor
            </label>
            <input
              id="aq-sf"
              className={inputClass}
              inputMode="decimal"
              value={input.safetyFactor}
              onChange={(e) => set({ safetyFactor: e.target.value })}
            />
            <p className="mt-1 text-xs text-muted-foreground">
              Multiplies hydrostatic load in the stress formula. Does not alone
              guarantee a safe aquarium.
            </p>
            <FieldError message={errors.safetyFactor} />
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="aq-glass">
              Glass Type
            </label>
            <select
              id="aq-glass"
              className={selectClass}
              value={input.glassType}
              onChange={(e) =>
                set({ glassType: e.target.value as GlassType })
              }
            >
              <option value="annealed">Annealed</option>
              <option value="tempered">Tempered</option>
              <option value="laminated">Laminated</option>
              <option value="custom">Other / Custom</option>
            </select>
            <p className="mt-1 text-xs text-muted-foreground">
              {GLASS_HELP[input.glassType]}
            </p>
          </div>
          <div>
            <label className={labelClass} htmlFor="aq-bottom">
              Bottom Support
            </label>
            <select
              id="aq-bottom"
              className={selectClass}
              value={input.bottomSupport}
              onChange={(e) =>
                set({
                  bottomSupport: e.target.value as 'full' | 'perimeter',
                })
              }
            >
              <option value="full">Full bottom support (foam/pad)</option>
              <option value="perimeter">Perimeter support only</option>
            </select>
          </div>
        </div>

        {input.glassType === 'custom' ? (
          <div>
            <label className={labelClass} htmlFor="aq-custom-mpa">
              Characteristic strength (MPa)
            </label>
            <input
              id="aq-custom-mpa"
              className={inputClass}
              inputMode="decimal"
              value={input.customStrengthMpa}
              onChange={(e) => set({ customStrengthMpa: e.target.value })}
            />
            <FieldError message={errors.customStrengthMpa} />
          </div>
        ) : null}

        <div>
          <label className={labelClass} htmlFor="aq-extra">
            Extra dry weight (kg, optional)
          </label>
          <input
            id="aq-extra"
            className={inputClass}
            inputMode="decimal"
            placeholder="Substrate, rocks, equipment…"
            value={input.extraWeightKg}
            onChange={(e) => set({ extraWeightKg: e.target.value })}
          />
          <FieldError message={errors.extraWeightKg} />
        </div>

        <div className="flex flex-wrap gap-2">
          <Button type="button" className={btnGreen} onClick={onCalculate}>
            Calculate
          </Button>
          <Button type="button" variant="outline" onClick={onReset}>
            Reload Calculator
          </Button>
          <Button type="button" variant="outline" onClick={onClear}>
            Clear All Changes
          </Button>
        </div>
        {errors.form ? <FieldError message={errors.form} /> : null}
      </div>
    </section>
  );
}

export function AquariumPropertiesModule({
  result,
}: {
  result: AquariumGlassResult | null;
}) {
  if (!result) {
    return (
      <section className="space-y-3">
        <h2 className={h2}>Aquarium Properties</h2>
        <div className={panelClass}>
          <p className="text-sm text-muted-foreground">
            Volume, panel thickness estimates, and surface area appear after
            Calculate.
          </p>
        </div>
      </section>
    );
  }

  const wall = result.panels.find((p) => p.panel === 'front')!;
  const side = result.panels.find((p) => p.panel === 'left')!;
  const bottom = result.panels.find((p) => p.panel === 'bottom')!;

  return (
    <section className="space-y-3">
      <h2 className={h2}>Aquarium Properties</h2>
      <div className={`space-y-3 ${statusClass(result.overallStatus)} p-4`}>
        <div>
          <p className="text-xs uppercase tracking-wide text-muted-foreground">
            Recommended wall stock
          </p>
          <p className="text-3xl font-semibold tabular-nums">
            {formatNum(result.wallThicknessStockM * 1000, 1)} mm
          </p>
          <p className="text-sm text-muted-foreground">
            ({formatThickness(result.wallThicknessStockM, 'in')}) · Front/back &amp;
            sides use the larger of panel estimates
          </p>
        </div>
        <ul className="grid gap-2 text-sm sm:grid-cols-2">
          <li>
            Volume:{' '}
            <strong className="tabular-nums">
              {formatNum(result.volumeL, 1)} L
            </strong>{' '}
            · {formatNum(result.volumeM3, 4)} m³ ·{' '}
            {formatNum(result.volumeUssgal, 2)} US gal
          </li>
          <li>
            Net water area:{' '}
            <strong className="tabular-nums">
              {formatNum(result.netWaterAreaM2 * 1e4, 1)} cm²
            </strong>{' '}
            · {formatNum(result.netWaterAreaM2, 4)} m² ·{' '}
            {formatNum(result.netWaterAreaM2 / 0.00064516, 1)} in²
          </li>
          <li>
            Front/back stock:{' '}
            <strong>{formatNum(wall.thicknessStockM * 1000, 1)} mm</strong>
          </li>
          <li>
            Side stock:{' '}
            <strong>{formatNum(side.thicknessStockM * 1000, 1)} mm</strong>
          </li>
          <li>
            Bottom stock:{' '}
            <strong>{formatNum(bottom.thicknessStockM * 1000, 1)} mm</strong>{' '}
            ({result.bottomSupport})
          </li>
          <li>
            Max hydrostatic pressure:{' '}
            <strong className="tabular-nums">
              {formatNum(result.hydrostaticMaxPa / 1000, 2)} kPa
            </strong>
          </li>
        </ul>
      </div>
    </section>
  );
}

export function GlassDeflectionModule({
  result,
  open,
  onToggle,
}: {
  result: AquariumGlassResult | null;
  open: boolean;
  onToggle: (open: boolean) => void;
}) {
  return (
    <details
      className="rounded-xl border border-border bg-muted/35 p-4"
      open={open}
      onToggle={(e) => onToggle((e.target as HTMLDetailsElement).open)}
    >
      <summary className="cursor-pointer text-base font-semibold text-sky-800">
        Glass Deflection Results
      </summary>
      {!result ? (
        <p className="mt-3 text-sm text-muted-foreground">
          Run Calculate to estimate panel deflection under design load.
        </p>
      ) : (
        <div className="mt-4 space-y-3">
          <p className="text-xs text-muted-foreground">
            Safety factor {result.safetyFactor}. Deflection uses design pressure
            (load × SF) and stock thickness.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[28rem] border-collapse text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs">
                  <th className="px-2 py-1.5">Panel</th>
                  <th className="px-2 py-1.5">Calc t</th>
                  <th className="px-2 py-1.5">Stock t</th>
                  <th className="px-2 py-1.5">δ</th>
                  <th className="px-2 py-1.5">Status</th>
                </tr>
              </thead>
              <tbody>
                {result.panels.map((p) => (
                  <tr key={p.panel} className="border-b border-border/70">
                    <td className="px-2 py-1.5 capitalize">{p.panel}</td>
                    <td className="px-2 py-1.5 tabular-nums">
                      {formatNum(p.thicknessCalcM * 1000, 2)} mm
                    </td>
                    <td className="px-2 py-1.5 tabular-nums">
                      {formatNum(p.thicknessStockM * 1000, 1)} mm
                    </td>
                    <td className="px-2 py-1.5 tabular-nums">
                      {p.panel === 'bottom' && result.bottomSupport === 'full'
                        ? 'n/a'
                        : `${formatNum(p.deflectionM * 1000, 2)} mm`}
                    </td>
                    <td className="px-2 py-1.5 text-xs">{p.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="list-disc space-y-1 pl-5 text-xs text-muted-foreground">
            {result.assumptions.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
      )}
    </details>
  );
}

export function DensityModule({
  input,
  errors,
  open,
  onChange,
  onToggle,
}: {
  input: AquariumGlassInput;
  errors: FieldErrors;
  open: boolean;
  onChange: (next: AquariumGlassInput) => void;
  onToggle: (open: boolean) => void;
}) {
  return (
    <details
      className="rounded-xl border border-border bg-muted/35 p-4"
      open={open}
      onToggle={(e) => onToggle((e.target as HTMLDetailsElement).open)}
    >
      <summary className="cursor-pointer text-base font-semibold text-sky-800">
        Glass and Water Density Values
      </summary>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="aq-wd">
            Water density (kg/m³)
          </label>
          <input
            id="aq-wd"
            className={inputClass}
            inputMode="decimal"
            value={input.waterDensity}
            onChange={(e) =>
              onChange({ ...input, waterDensity: e.target.value })
            }
          />
          <p className="mt-1 text-xs text-muted-foreground">
            Fresh water ≈ 1000; saltwater is often slightly higher.
          </p>
          <FieldError message={errors.waterDensity} />
        </div>
        <div>
          <label className={labelClass} htmlFor="aq-gd">
            Glass density (kg/m³)
          </label>
          <input
            id="aq-gd"
            className={inputClass}
            inputMode="decimal"
            value={input.glassDensity}
            onChange={(e) =>
              onChange({ ...input, glassDensity: e.target.value })
            }
          />
          <p className="mt-1 text-xs text-muted-foreground">
            Typical soda-lime glass ≈ 2500 kg/m³.
          </p>
          <FieldError message={errors.glassDensity} />
        </div>
      </div>
    </details>
  );
}

export function WeightModule({ result }: { result: AquariumGlassResult | null }) {
  return (
    <section className="space-y-3">
      <h2 className={h2}>Water and Aquarium Weight</h2>
      <div className={panelClass}>
        {!result ? (
          <p className="text-sm text-muted-foreground">
            Glass, water, and total weights appear after Calculate.
          </p>
        ) : (
          <ul className="space-y-2 text-sm">
            <li>
              Glass weight:{' '}
              <strong className="tabular-nums">
                {formatNum(result.glassWeightKg, 1)} kg
              </strong>{' '}
              ({formatNum(kgToLb(result.glassWeightKg), 1)} lb)
            </li>
            <li>
              Water weight:{' '}
              <strong className="tabular-nums">
                {formatNum(result.waterWeightKg, 1)} kg
              </strong>{' '}
              ({formatNum(kgToLb(result.waterWeightKg), 1)} lb)
            </li>
            {result.extraWeightKg > 0 ? (
              <li>
                Extra dry weight:{' '}
                <strong className="tabular-nums">
                  {formatNum(result.extraWeightKg, 1)} kg
                </strong>
              </li>
            ) : null}
            <li className="text-base">
              Total:{' '}
              <strong className="tabular-nums">
                {formatNum(result.totalWeightKg, 1)} kg
              </strong>{' '}
              ({formatNum(kgToLb(result.totalWeightKg), 1)} lb)
            </li>
          </ul>
        )}
      </div>
    </section>
  );
}
