'use client';

import { BULB_PLANTS, getPlantInfo } from './calculation';
import type {
  BulbPlantId,
  BulbSpacingFieldErrors,
  BulbSpacingInput,
  BulbSpacingResult,
  PlantGrid,
} from './types';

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
  'flex h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: BulbSpacingInput;
  errors: BulbSpacingFieldErrors;
  result: BulbSpacingResult | null;
  onChange: (input: BulbSpacingInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function BulbSpacingForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<BulbSpacingInput>) =>
    onChange({ ...input, ...patch });
  const plant = getPlantInfo(input.plantId);

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="bulb-grid">
            Plant grid
          </label>
          <select
            id="bulb-grid"
            className={selectClass}
            value={input.grid}
            onChange={(e) => set({ grid: e.target.value as PlantGrid })}
          >
            <option value="rectangular">Rectangular</option>
            <option value="triangular">Triangular</option>
          </select>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="bulb-l">
              Length
            </label>
            <div className={shellClass}>
              <input
                id="bulb-l"
                className={inputClass}
                inputMode="decimal"
                value={input.lengthM}
                onChange={(e) => set({ lengthM: e.target.value })}
                aria-invalid={Boolean(errors.lengthM)}
                autoComplete="off"
              />
              <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
                m
              </span>
            </div>
            <FieldError message={errors.lengthM} />
          </div>
          <div>
            <label className={labelClass} htmlFor="bulb-w">
              Width
            </label>
            <div className={shellClass}>
              <input
                id="bulb-w"
                className={inputClass}
                inputMode="decimal"
                value={input.widthM}
                onChange={(e) => set({ widthM: e.target.value })}
                aria-invalid={Boolean(errors.widthM)}
                autoComplete="off"
              />
              <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
                m
              </span>
            </div>
            <FieldError message={errors.widthM} />
          </div>
        </div>

        <div>
          <label className={labelClass} htmlFor="bulb-border">
            Border
          </label>
          <div className={shellClass}>
            <input
              id="bulb-border"
              className={inputClass}
              inputMode="decimal"
              value={input.borderM}
              onChange={(e) => set({ borderM: e.target.value })}
              aria-invalid={Boolean(errors.borderM)}
              autoComplete="off"
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              m
            </span>
          </div>
          <FieldError message={errors.borderM} />
        </div>

        <div>
          <p className={labelClass}>Area</p>
          <div className={readClass}>
            {result ? `${result.areaM2.toFixed(4)} m²` : '—'}
          </div>
        </div>
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Plant information</p>
        <div>
          <label className={labelClass} htmlFor="bulb-plant">
            Plant
          </label>
          <select
            id="bulb-plant"
            className={selectClass}
            value={input.plantId}
            onChange={(e) => {
              const plantId = e.target.value as BulbPlantId;
              const info = getPlantInfo(plantId);
              set({
                plantId,
                plantSpacingCm: String(info.spacingCm),
                rowSpacingCm:
                  input.grid === 'rectangular'
                    ? String(info.spacingCm)
                    : input.rowSpacingCm,
              });
            }}
          >
            {BULB_PLANTS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
        </div>

        <div className="rounded-lg border border-border bg-white/80 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
          <p className="font-medium text-accent">{plant.label}</p>
          <p>Type: {plant.type}</p>
          <p>Height: {plant.height}</p>
          <p>Width: {plant.width}</p>
          <p>Spacing: {plant.spacingCm} cm</p>
          <p>Plant in: {plant.plantIn}</p>
          <p>Flowers in: {plant.flowersIn}</p>
          <p>Plant likes: {plant.likes}</p>
        </div>

        <div>
          <label className={labelClass} htmlFor="bulb-s">
            Plant spacing (s)
          </label>
          <div className={shellClass}>
            <input
              id="bulb-s"
              className={inputClass}
              inputMode="decimal"
              value={input.plantSpacingCm}
              onChange={(e) => set({ plantSpacingCm: e.target.value })}
              aria-invalid={Boolean(errors.plantSpacingCm)}
              autoComplete="off"
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              cm
            </span>
          </div>
          <FieldError message={errors.plantSpacingCm} />
        </div>

        {input.grid === 'rectangular' ? (
          <div>
            <label className={labelClass} htmlFor="bulb-r">
              Row spacing (r)
            </label>
            <div className={shellClass}>
              <input
                id="bulb-r"
                className={inputClass}
                inputMode="decimal"
                value={input.rowSpacingCm}
                onChange={(e) => set({ rowSpacingCm: e.target.value })}
                aria-invalid={Boolean(errors.rowSpacingCm)}
                autoComplete="off"
              />
              <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
                cm
              </span>
            </div>
            <FieldError message={errors.rowSpacingCm} />
          </div>
        ) : (
          <div>
            <p className={labelClass}>Row spacing (r)</p>
            <div className={readClass}>
              {result
                ? `${(result.rowSpacingM * 100).toFixed(2)} cm (auto √3/2·s)`
                : '—'}
            </div>
          </div>
        )}

        <div>
          <p className={labelClass}>Number of plants</p>
          <div className={readClass}>
            {result ? result.plantCount : '—'}
          </div>
        </div>
      </div>

      {result ? (
        <p className="text-xs leading-relaxed text-muted-foreground">
          {result.interpretation} {result.disclaimer}
        </p>
      ) : null}
    </div>
  );
}
