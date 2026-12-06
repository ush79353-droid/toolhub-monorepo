'use client';

import type {
  WallpaperFieldErrors,
  WallpaperInput,
  WallpaperProjectType,
  WallpaperResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const unitClass =
  'shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground';
const resultRowClass =
  'flex items-baseline justify-between gap-3 border-b border-border/60 py-2 last:border-0';

interface Props {
  input: WallpaperInput;
  errors: WallpaperFieldErrors;
  result: WallpaperResult | null;
  onChange: (input: WallpaperInput) => void;
}

function Field({
  id,
  label,
  unit,
  value,
  error,
  onChange,
}: {
  id: string;
  label: string;
  unit: string;
  value: string;
  error?: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={`wp-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`wp-${id}`}
          className={inputClass}
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          autoComplete="off"
        />
        {unit ? <span className={unitClass}>{unit}</span> : null}
      </div>
      {error ? <p className="mt-1 text-xs text-rose-600">{error}</p> : null}
    </div>
  );
}

export function WallpaperForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<WallpaperInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Estimate wallpaper rolls from room size, openings, roll size, and
        pattern repeat. Educational only.
      </p>

      <div>
        <label className={labelClass} htmlFor="wp-project">
          Project type
        </label>
        <div className={shellClass}>
          <select
            id="wp-project"
            className={`${inputClass} appearance-none`}
            value={input.projectType}
            onChange={(e) =>
              set({
                projectType: e.target.value as WallpaperProjectType,
              })
            }
          >
            <option value="rectangular">Rectangular room</option>
            <option value="custom-area">Custom surface area</option>
          </select>
        </div>
      </div>

      <p className="text-[13px] font-semibold text-accent">Room dimensions</p>
      {input.projectType === 'rectangular' ? (
        <>
          <Field
            id="lengthM"
            label="Room length"
            unit="m"
            value={input.lengthM}
            error={errors.lengthM}
            onChange={(lengthM) => set({ lengthM })}
          />
          <Field
            id="widthM"
            label="Room width"
            unit="m"
            value={input.widthM}
            error={errors.widthM}
            onChange={(widthM) => set({ widthM })}
          />
        </>
      ) : null}
      <Field
        id="heightM"
        label="Room height"
        unit="m"
        value={input.heightM}
        error={errors.heightM}
        onChange={(heightM) => set({ heightM })}
      />
      <Field
        id="roomSurfaceAreaM2"
        label="Room surface area"
        unit="m²"
        value={input.roomSurfaceAreaM2}
        error={errors.roomSurfaceAreaM2}
        onChange={(roomSurfaceAreaM2) => set({ roomSurfaceAreaM2 })}
      />

      <p className="text-[13px] font-semibold text-accent">Doors</p>
      <Field
        id="doorCount"
        label="Number of doors"
        unit="—"
        value={input.doorCount}
        error={errors.doorCount}
        onChange={(doorCount) => set({ doorCount })}
      />
      <Field
        id="doorHeightCm"
        label="Door height"
        unit="cm"
        value={input.doorHeightCm}
        error={errors.doorHeightCm}
        onChange={(doorHeightCm) => set({ doorHeightCm })}
      />
      <Field
        id="doorWidthCm"
        label="Door width"
        unit="cm"
        value={input.doorWidthCm}
        error={errors.doorWidthCm}
        onChange={(doorWidthCm) => set({ doorWidthCm })}
      />
      <Field
        id="totalDoorsAreaM2"
        label="Total doors area"
        unit="m²"
        value={input.totalDoorsAreaM2}
        error={errors.totalDoorsAreaM2}
        onChange={(totalDoorsAreaM2) => set({ totalDoorsAreaM2 })}
      />

      <p className="text-[13px] font-semibold text-accent">Windows</p>
      <Field
        id="windowCount"
        label="Number of windows"
        unit="—"
        value={input.windowCount}
        error={errors.windowCount}
        onChange={(windowCount) => set({ windowCount })}
      />
      <Field
        id="windowHeightCm"
        label="Window height"
        unit="cm"
        value={input.windowHeightCm}
        error={errors.windowHeightCm}
        onChange={(windowHeightCm) => set({ windowHeightCm })}
      />
      <Field
        id="windowWidthCm"
        label="Window width"
        unit="cm"
        value={input.windowWidthCm}
        error={errors.windowWidthCm}
        onChange={(windowWidthCm) => set({ windowWidthCm })}
      />
      <Field
        id="totalWindowsAreaM2"
        label="Total windows area"
        unit="m²"
        value={input.totalWindowsAreaM2}
        error={errors.totalWindowsAreaM2}
        onChange={(totalWindowsAreaM2) => set({ totalWindowsAreaM2 })}
      />

      <p className="text-[13px] font-semibold text-accent">Wallpaper</p>
      <Field
        id="rollLengthM"
        label="Roll length"
        unit="m"
        value={input.rollLengthM}
        error={errors.rollLengthM}
        onChange={(rollLengthM) => set({ rollLengthM })}
      />
      <Field
        id="rollWidthM"
        label="Roll width"
        unit="m"
        value={input.rollWidthM}
        error={errors.rollWidthM}
        onChange={(rollWidthM) => set({ rollWidthM })}
      />
      <Field
        id="patternRepeatM"
        label="Pattern repeat"
        unit="m"
        value={input.patternRepeatM}
        error={errors.patternRepeatM}
        onChange={(patternRepeatM) => set({ patternRepeatM })}
      />
      <Field
        id="costPerRoll"
        label="Cost per roll"
        unit="PKR"
        value={input.costPerRoll}
        error={errors.costPerRoll}
        onChange={(costPerRoll) => set({ costPerRoll })}
      />

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Adjusted height</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.adjustedHeightM} m` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">
            Adjusted room area
          </span>
          <span className="tabular-nums text-accent">
            {result ? `${result.adjustedRoomAreaM2} m²` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Number of rolls</span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result ? result.rolls : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Total cost</span>
          <span className="tabular-nums text-accent">
            {result?.totalCost != null ? `${result.totalCost} PKR` : '—'}
          </span>
        </div>
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}
      {result ? (
        <p className="text-xs leading-relaxed text-muted-foreground">
          {result.interpretation} {result.disclaimer}
        </p>
      ) : null}
    </div>
  );
}
