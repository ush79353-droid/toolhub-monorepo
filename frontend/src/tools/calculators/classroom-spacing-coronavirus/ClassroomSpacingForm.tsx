'use client';

import { ClassroomSeatingDiagram } from './ClassroomSeatingDiagram';
import {
  GUIDANCE_NOTE,
  type ClassroomSpacingFieldErrors,
  type ClassroomSpacingInput,
  type ClassroomSpacingResult,
  type SeatingMode,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const resultInputClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const headingClass = 'mb-3 text-sm font-semibold text-accent';

interface Props {
  input: ClassroomSpacingInput;
  errors: ClassroomSpacingFieldErrors;
  result: ClassroomSpacingResult | null;
  incomplete: boolean;
  onEdit: (patch: Partial<ClassroomSpacingInput>) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function NumberField({
  id,
  label,
  value,
  tip,
  unit = 'm',
  error,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  tip?: string;
  unit?: string;
  error?: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id} title={tip}>
        {label}
        {tip ? (
          <span
            className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-border text-[10px] text-muted-foreground"
            title={tip}
            aria-label={tip}
          >
            i
          </span>
        ) : null}
      </label>
      <div className="relative">
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={0}
          step="any"
          className={`${inputClass} pr-10`}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
          {unit}
        </span>
      </div>
      <FieldError message={error} />
    </div>
  );
}

export function ClassroomSpacingForm({
  input,
  errors,
  result,
  incomplete,
  onEdit,
}: Props) {
  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <ClassroomSeatingDiagram mode={input.mode} result={result} />

      <div className={sectionClass}>
        <h3 className={headingClass}>Spacing mode</h3>
        <fieldset>
          <legend className="sr-only">Spacing mode</legend>
          <div className="space-y-2">
            {(
              [
                ['rectangular', 'Rectangular'],
                ['triangular', 'Triangular'],
              ] as const
            ).map(([value, label]) => (
              <label
                key={value}
                className="flex items-start gap-2 text-sm text-accent"
              >
                <input
                  type="radio"
                  className="mt-1"
                  name="classroom-spacing-mode"
                  checked={input.mode === value}
                  onChange={() => onEdit({ mode: value as SeatingMode })}
                />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className={sectionClass}>
        <NumberField
          id="cls-social"
          label="Social distancing"
          value={input.socialDistance}
          tip="Minimum center-to-center spacing between adjacent desks. Effective edge clearance = max(user gap, social − desk size)."
          error={errors.socialDistance}
          onChange={(v) => onEdit({ socialDistance: v })}
        />
      </div>

      <div className={`${sectionClass} space-y-3`}>
        <h3 className={headingClass}>
          Seatable area (without teacher&apos;s space)
        </h3>
        <NumberField
          id="cls-len"
          label="Area length"
          value={input.areaLength}
          tip="Usable classroom length after excluding teacher / restricted areas."
          error={errors.areaLength}
          onChange={(v) => onEdit({ areaLength: v })}
        />
        <NumberField
          id="cls-wid"
          label="Area width"
          value={input.areaWidth}
          tip="Usable classroom width after excluding teacher / restricted areas."
          error={errors.areaWidth}
          onChange={(v) => onEdit({ areaWidth: v })}
        />
        {result ? (
          <p className="text-xs text-muted-foreground">
            Available area A = L × W = {result.areaM2.toFixed(2)} m²
          </p>
        ) : null}
      </div>

      <div className={`${sectionClass} space-y-3`}>
        <h3 className={headingClass}>Desk dimensions</h3>
        <NumberField
          id="cls-dl"
          label="Desk length"
          value={input.deskLength}
          tip="Physical desk footprint along the front-to-back axis before orientation search."
          error={errors.deskLength}
          onChange={(v) => onEdit({ deskLength: v })}
        />
        <NumberField
          id="cls-dw"
          label="Desk width"
          value={input.deskWidth}
          tip="Physical desk footprint along the side-to-side axis before orientation search."
          error={errors.deskWidth}
          onChange={(v) => onEdit({ deskWidth: v })}
        />
      </div>

      <div className={`${sectionClass} space-y-3`}>
        <h3 className={headingClass}>Minimum desk distance</h3>
        <NumberField
          id="cls-gs"
          label="Min distance between desks (side to side)"
          value={input.gapSide}
          tip="Edge-to-edge side clearance. Combined with social distancing via the stricter requirement."
          error={errors.gapSide}
          onChange={(v) => onEdit({ gapSide: v })}
        />
        <NumberField
          id="cls-gf"
          label="Min distance between desks (front to back)"
          value={input.gapFront}
          tip="Edge-to-edge front-to-back clearance. Combined with social distancing via the stricter requirement."
          error={errors.gapFront}
          onChange={(v) => onEdit({ gapFront: v })}
        />
      </div>

      <div className={`${sectionClass} space-y-3`}>
        <h3 className={headingClass}>Result</h3>
        <div>
          <label className={labelClass} htmlFor="cls-cap">
            The area can fit
          </label>
          <div className="relative">
            <input
              id="cls-cap"
              className={`${resultInputClass} pr-20`}
              readOnly
              value={result ? String(result.capacity) : ''}
              placeholder={incomplete ? 'Complete all fields' : ''}
            />
            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
              students
            </span>
          </div>
        </div>
      </div>

      <div className={outClass}>
        <h3 className="text-sm font-semibold text-accent">Capacity details</h3>
        {result ? (
          <div className="mt-3 space-y-2 text-sm text-accent">
            <p className="text-3xl font-semibold tabular-nums">
              {result.capacity}
              <span className="ml-2 text-sm font-normal text-muted-foreground">
                students
              </span>
            </p>
            <ul className="space-y-1 text-xs text-muted-foreground">
              <li>Mode: {result.mode}</li>
              <li>
                Rows: {result.rows} · max desks/row: {result.desksPerRowMax}
              </li>
              <li>
                Effective gaps: side {result.effectiveGapSide.toFixed(2)} m /
                front {result.effectiveGapFront.toFixed(2)} m
              </li>
              <li>Orientation: {result.orientationLabel}</li>
            </ul>
            <p className="text-xs text-muted-foreground">
              Estimated classroom capacity based on the selected seating
              configuration, available classroom dimensions, desk dimensions,
              and minimum spacing requirements.
            </p>
          </div>
        ) : (
          <p className="mt-2 text-xs text-muted-foreground">
            Complete all fields to estimate how many desks fit fully inside the
            seatable area.
          </p>
        )}
      </div>
    </div>
  );
}
