'use client';

import {
  densityForGrid,
  spacingFromDensity,
} from './calculation';
import type {
  GardenGrid,
  PlantSpacingFieldErrors,
  PlantSpacingInput,
  PlantSpacingResult,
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
const radioRow = 'flex flex-wrap gap-3 text-sm text-accent';

interface Props {
  input: PlantSpacingInput;
  errors: PlantSpacingFieldErrors;
  result: PlantSpacingResult | null;
  onChange: (input: PlantSpacingInput) => void;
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
  unit,
  error,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  unit: string;
  error?: string;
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
          aria-invalid={Boolean(error)}
          autoComplete="off"
        />
        <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
          {unit}
        </span>
      </div>
      <FieldError message={error} />
    </div>
  );
}

function densityDisplay(
  grid: GardenGrid,
  spacingCm: string,
  result: PlantSpacingResult | null,
): string {
  if (result?.densityPerM2 != null) return String(result.densityPerM2);
  const s = Number(spacingCm);
  if (!Number.isFinite(s) || s <= 0) return '';
  return String(Math.round(densityForGrid(grid, s / 100) * 10000) / 10000);
}

export function PlantSpacingForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<PlantSpacingInput>) =>
    onChange({ ...input, ...patch });

  const onSpacing = (plantSpacingCm: string) => {
    const s = Number(plantSpacingCm);
    if (Number.isFinite(s) && s > 0 && input.gardenGrid !== 'rectangular') {
      const d = densityForGrid(input.gardenGrid, s / 100);
      set({
        plantSpacingCm,
        densityPerM2: String(Math.round(d * 10000) / 10000),
      });
      return;
    }
    set({ plantSpacingCm });
  };

  const onDensity = (densityPerM2: string) => {
    const d = Number(densityPerM2);
    if (
      Number.isFinite(d) &&
      d > 0 &&
      input.gardenGrid !== 'rectangular'
    ) {
      const spacingM = spacingFromDensity(input.gardenGrid, d);
      set({
        densityPerM2,
        plantSpacingCm: String(Math.round(spacingM * 10000) / 100),
      });
      return;
    }
    set({ densityPerM2 });
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Planting bed</h3>
        <fieldset>
          <legend className={labelClass}>Type of planting</legend>
          <div className={radioRow}>
            {(
              [
                ['garden', 'Garden grid'],
                ['hedgerow', 'Hedgerow'],
              ] as const
            ).map(([value, label]) => (
              <label key={value} className="inline-flex items-center gap-2">
                <input
                  type="radio"
                  name="plantingType"
                  checked={input.plantingType === value}
                  onChange={() => set({ plantingType: value })}
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>

        {input.plantingType === 'garden' ? (
          <>
            <fieldset>
              <legend className={labelClass}>Plant grid</legend>
              <div className={radioRow}>
                {(
                  [
                    ['square', 'Square'],
                    ['rectangular', 'Rectangular'],
                    ['triangular', 'Triangular'],
                  ] as const
                ).map(([value, label]) => (
                  <label key={value} className="inline-flex items-center gap-2">
                    <input
                      type="radio"
                      name="gardenGrid"
                      checked={input.gardenGrid === value}
                      onChange={() => set({ gardenGrid: value })}
                    />
                    {label}
                  </label>
                ))}
              </div>
            </fieldset>

            <Num
              id="ps-length"
              label="Area length"
              value={input.lengthM}
              unit="m"
              error={errors.lengthM}
              onChange={(v) => set({ lengthM: v })}
            />
            <Num
              id="ps-width"
              label="Area width"
              value={input.widthM}
              unit="m"
              error={errors.widthM}
              onChange={(v) => set({ widthM: v })}
            />
            <div>
              <p className={labelClass}>Area size</p>
              <div className={readClass}>
                {result ? `${result.areaM2} m²` : '—'}
              </div>
            </div>
            <Num
              id="ps-border"
              label="Border"
              value={input.borderCm}
              unit="cm"
              error={errors.borderCm}
              onChange={(v) => set({ borderCm: v })}
            />
          </>
        ) : (
          <>
            <fieldset>
              <legend className={labelClass}>Question</legend>
              <div className="space-y-2 text-sm text-accent">
                {(
                  [
                    ['howMany', 'How many plants do I need?'],
                    ['arrange', 'How should I arrange my plants?'],
                  ] as const
                ).map(([value, label]) => (
                  <label key={value} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="hedgeQuestion"
                      checked={input.hedgeQuestion === value}
                      onChange={() => set({ hedgeQuestion: value })}
                    />
                    {label}
                  </label>
                ))}
              </div>
            </fieldset>
            <div>
              <label className={labelClass} htmlFor="ps-hedge-rows">
                Number of rows
              </label>
              <div className={shellClass}>
                <select
                  id="ps-hedge-rows"
                  className={inputClass}
                  value={input.hedgeRows}
                  onChange={(e) =>
                    set({
                      hedgeRows: e.target.value as PlantSpacingInput['hedgeRows'],
                    })
                  }
                >
                  <option value="1">Single</option>
                  <option value="2">Double</option>
                  <option value="3">Triple</option>
                  <option value="4">Four</option>
                  <option value="5">Five</option>
                </select>
              </div>
            </div>
            <Num
              id="ps-hedge-len"
              label="Length of hedge"
              value={input.hedgeLengthM}
              unit="m"
              error={errors.hedgeLengthM}
              onChange={(v) => set({ hedgeLengthM: v })}
            />
            {input.hedgeQuestion === 'howMany' ? (
              <Num
                id="ps-hedge-sp"
                label="Plant spacing"
                value={input.hedgeSpacingCm}
                unit="cm"
                error={errors.hedgeSpacingCm}
                onChange={(v) => set({ hedgeSpacingCm: v })}
              />
            ) : (
              <Num
                id="ps-hedge-ppr"
                label="Plants per row"
                value={input.hedgePlantsPerRow}
                unit=""
                error={errors.hedgePlantsPerRow}
                onChange={(v) => set({ hedgePlantsPerRow: v })}
              />
            )}
          </>
        )}
      </div>

      {input.plantingType === 'garden' ? (
        <div className={sectionClass}>
          <h3 className="text-sm font-semibold text-accent">Spacing</h3>
          <Num
            id="ps-spacing"
            label="Plant spacing (s)"
            value={input.plantSpacingCm}
            unit="cm"
            error={errors.plantSpacingCm}
            onChange={onSpacing}
          />
          {input.gardenGrid === 'rectangular' ? (
            <Num
              id="ps-row"
              label="Row spacing"
              value={input.rowSpacingCm}
              unit="cm"
              error={errors.rowSpacingCm}
              onChange={(v) => set({ rowSpacingCm: v })}
            />
          ) : null}
          {input.gardenGrid !== 'rectangular' ? (
            <Num
              id="ps-density"
              label="Density"
              value={
                input.densityPerM2 ||
                densityDisplay(input.gardenGrid, input.plantSpacingCm, result)
              }
              unit="plants/m²"
              error={errors.densityPerM2}
              onChange={onDensity}
            />
          ) : null}
          {result?.triangleRowSpacingM != null ? (
            <div>
              <p className={labelClass}>Triangular row spacing</p>
              <div className={readClass}>
                {(result.triangleRowSpacingM * 100).toFixed(1)} cm
              </div>
            </div>
          ) : null}
          <div>
            <p className={labelClass}>Total plants</p>
            <div className={readClass}>
              {result ? result.totalPlants : '—'}
            </div>
          </div>
          {result?.rows != null && result.plantsPerRow != null ? (
            <p className="text-xs text-muted-foreground">
              {result.rows} row(s) × {result.plantsPerRow}
              {result.evenRowPlants != null
                ? ` (odd) / ${result.evenRowPlants} (even)`
                : ''}{' '}
              plants per row
            </p>
          ) : null}
        </div>
      ) : (
        <div className={sectionClass}>
          <h3 className="text-sm font-semibold text-accent">Hedgerow result</h3>
          <div>
            <p className={labelClass}>Total plants</p>
            <div className={readClass}>
              {result ? result.totalPlants : '—'}
            </div>
          </div>
          {result?.triangleRowSpacingM != null &&
          input.hedgeQuestion === 'arrange' ? (
            <div>
              <p className={labelClass}>Plant spacing</p>
              <div className={readClass}>
                {(result.triangleRowSpacingM * 100).toFixed(1)} cm
              </div>
            </div>
          ) : null}
        </div>
      )}

      <details className="rounded-xl border border-border bg-muted/15 p-3 sm:p-4">
        <summary className="cursor-pointer text-sm font-semibold text-accent">
          Plants cost
        </summary>
        <div className="mt-3 space-y-3">
          <Num
            id="ps-cost"
            label="Cost per plant"
            value={input.costPerPlant}
            unit=""
            error={errors.costPerPlant}
            onChange={(v) => set({ costPerPlant: v })}
          />
          <div>
            <p className={labelClass}>Planting cost</p>
            <div className={readClass}>
              {result?.plantingCost != null ? result.plantingCost : '—'}
            </div>
          </div>
        </div>
      </details>

      {result ? (
        <p className="text-xs leading-relaxed text-muted-foreground">
          {result.interpretation} {result.disclaimer}
        </p>
      ) : null}
    </div>
  );
}
