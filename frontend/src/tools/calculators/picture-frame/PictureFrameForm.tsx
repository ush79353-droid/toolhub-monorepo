'use client';

import { ChevronDown } from 'lucide-react';
import {
  LENGTH_UNIT_OPTIONS,
  type LengthUnit,
  type PictureFrameFieldErrors,
  type PictureFrameInput,
} from './types';
import { convertMeasurement, formatLength } from './calculation';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const cardClass =
  'space-y-3 rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5';
const selectClass = `${inputClass} max-w-[6.5rem]`;

interface Props {
  input: PictureFrameInput;
  errors: PictureFrameFieldErrors;
  onChange: (next: PictureFrameInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function NumField({
  id,
  label,
  value,
  error,
  onChange,
  unit,
  showUnit = true,
}: {
  id: string;
  label: string;
  value: string;
  error?: string;
  onChange: (v: string) => void;
  unit: LengthUnit;
  showUnit?: boolean;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <div className="flex gap-2">
        <input
          id={id}
          type="text"
          inputMode="decimal"
          className={inputClass}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
        />
        {showUnit ? (
          <span className="flex h-11 items-center text-xs text-muted-foreground">
            {unit}
          </span>
        ) : null}
      </div>
      <FieldError message={error} />
    </div>
  );
}

export function PictureFrameForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<PictureFrameInput>) =>
    onChange({ ...input, ...patch });

  const toggle = (key: keyof PictureFrameInput['open']) =>
    set({ open: { ...input.open, [key]: !input.open[key] } });

  const changeUnit = (next: LengthUnit) => {
    if (next === input.unit) return;
    const keys = [
      'pictureWidth',
      'pictureHeight',
      'pictureDepth',
      'matMargin',
      'matLeft',
      'matRight',
      'matTop',
      'matBottom',
      'mouldingWidth',
      'pictureClearance',
      'matClearance',
      'frameClearance',
      'collagePicWidth',
      'collagePicHeight',
      'horizontalSpacing',
      'verticalSpacing',
    ] as const;
    const patch: Partial<PictureFrameInput> = { unit: next };
    for (const k of keys) {
      const raw = input[k].trim();
      const n = Number(raw);
      if (raw && Number.isFinite(n)) {
        patch[k] = formatLength(convertMeasurement(n, input.unit, next));
      }
    }
    onChange({ ...input, ...patch });
  };

  return (
    <div className="space-y-4">
      <div className={cardClass}>
        <h3 className="text-[15px] font-semibold text-accent">
          Select the frame for your picture
        </h3>
        <fieldset>
          <legend className="sr-only">Frame type</legend>
          <div className="flex flex-wrap gap-4">
            {(
              [
                { value: 'picture', label: 'Picture' },
                { value: 'collage', label: 'Collage' },
              ] as const
            ).map((opt) => (
              <label
                key={opt.value}
                className="flex cursor-pointer items-center gap-2 text-sm text-accent"
              >
                <input
                  type="radio"
                  name="frame-type"
                  className="h-4 w-4 accent-primary"
                  checked={input.frameType === opt.value}
                  onChange={() => set({ frameType: opt.value })}
                />
                {opt.label}
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label className={labelClass} htmlFor="pf-unit">
            Measurement unit
          </label>
          <select
            id="pf-unit"
            className={selectClass}
            value={input.unit}
            onChange={(e) => changeUnit(e.target.value as LengthUnit)}
          >
            {LENGTH_UNIT_OPTIONS.map((u) => (
              <option key={u.value} value={u.value}>
                {u.label}
              </option>
            ))}
          </select>
        </div>
        {errors.form ? <FieldError message={errors.form} /> : null}
      </div>

      {/* Frame size / collage size */}
      <div className={cardClass}>
        <button
          type="button"
          className="flex w-full items-center justify-between text-left"
          aria-expanded={input.open.frameSize}
          onClick={() => toggle('frameSize')}
        >
          <h3 className="text-[15px] font-semibold text-accent">
            {input.frameType === 'collage' ? 'Collage layout' : 'Frame size'}
          </h3>
          <ChevronDown
            className={`h-4 w-4 text-muted-foreground transition-transform ${input.open.frameSize ? 'rotate-180' : ''}`}
            aria-hidden
          />
        </button>
        {input.open.frameSize ? (
          <div className="space-y-3 border-t border-border pt-3">
            {input.frameType === 'picture' ? (
              <>
                <NumField
                  id="pf-pw"
                  label="Picture width"
                  value={input.pictureWidth}
                  error={errors.pictureWidth}
                  unit={input.unit}
                  onChange={(v) => set({ pictureWidth: v })}
                />
                <NumField
                  id="pf-ph"
                  label="Picture height"
                  value={input.pictureHeight}
                  error={errors.pictureHeight}
                  unit={input.unit}
                  onChange={(v) => set({ pictureHeight: v })}
                />
              </>
            ) : (
              <>
                <div className="grid gap-3 sm:grid-cols-2">
                  <NumField
                    id="pf-cols"
                    label="Columns"
                    value={input.collageColumns}
                    error={errors.collageColumns}
                    unit={input.unit}
                    showUnit={false}
                    onChange={(v) => set({ collageColumns: v })}
                  />
                  <NumField
                    id="pf-rows"
                    label="Rows"
                    value={input.collageRows}
                    error={errors.collageRows}
                    unit={input.unit}
                    showUnit={false}
                    onChange={(v) => set({ collageRows: v })}
                  />
                </div>
                <NumField
                  id="pf-cpw"
                  label="Picture width (each)"
                  value={input.collagePicWidth}
                  error={errors.collagePicWidth}
                  unit={input.unit}
                  onChange={(v) => set({ collagePicWidth: v })}
                />
                <NumField
                  id="pf-cph"
                  label="Picture height (each)"
                  value={input.collagePicHeight}
                  error={errors.collagePicHeight}
                  unit={input.unit}
                  onChange={(v) => set({ collagePicHeight: v })}
                />
                <NumField
                  id="pf-hsp"
                  label="Horizontal spacing"
                  value={input.horizontalSpacing}
                  error={errors.horizontalSpacing}
                  unit={input.unit}
                  onChange={(v) => set({ horizontalSpacing: v })}
                />
                <NumField
                  id="pf-vsp"
                  label="Vertical spacing"
                  value={input.verticalSpacing}
                  error={errors.verticalSpacing}
                  unit={input.unit}
                  onChange={(v) => set({ verticalSpacing: v })}
                />
              </>
            )}
            <NumField
              id="pf-pd"
              label="Picture depth"
              value={input.pictureDepth}
              error={errors.pictureDepth}
              unit={input.unit}
              onChange={(v) => set({ pictureDepth: v })}
            />
          </div>
        ) : null}
      </div>

      {/* Mat */}
      <div className={cardClass}>
        <button
          type="button"
          className="flex w-full items-center justify-between text-left"
          aria-expanded={input.open.mat}
          onClick={() => toggle('mat')}
        >
          <h3 className="text-[15px] font-semibold text-accent">
            Mat and mounting
          </h3>
          <ChevronDown
            className={`h-4 w-4 text-muted-foreground transition-transform ${input.open.mat ? 'rotate-180' : ''}`}
            aria-hidden
          />
        </button>
        {input.open.mat ? (
          <div className="space-y-3 border-t border-border pt-3">
            <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
              <input
                type="checkbox"
                className="h-4 w-4 accent-primary"
                checked={input.unequalMargins}
                onChange={(e) => set({ unequalMargins: e.target.checked })}
              />
              Use unequal mat margins
            </label>
            {!input.unequalMargins ? (
              <NumField
                id="pf-mm"
                label="Mat margin (each side)"
                value={input.matMargin}
                error={errors.matMargin}
                unit={input.unit}
                onChange={(v) => set({ matMargin: v })}
              />
            ) : (
              <div className="grid gap-3 sm:grid-cols-2">
                <NumField
                  id="pf-ml"
                  label="Mat left"
                  value={input.matLeft}
                  error={errors.matLeft}
                  unit={input.unit}
                  onChange={(v) => set({ matLeft: v })}
                />
                <NumField
                  id="pf-mr"
                  label="Mat right"
                  value={input.matRight}
                  error={errors.matRight}
                  unit={input.unit}
                  onChange={(v) => set({ matRight: v })}
                />
                <NumField
                  id="pf-mt"
                  label="Mat top"
                  value={input.matTop}
                  error={errors.matTop}
                  unit={input.unit}
                  onChange={(v) => set({ matTop: v })}
                />
                <NumField
                  id="pf-mb"
                  label="Mat bottom"
                  value={input.matBottom}
                  error={errors.matBottom}
                  unit={input.unit}
                  onChange={(v) => set({ matBottom: v })}
                />
              </div>
            )}
            <p className="text-[11px] text-muted-foreground">
              Mat outer = opening + left/right (width) and top/bottom (height).
              Opening equals the picture size unless picture clearance is set.
            </p>
          </div>
        ) : null}
      </div>

      {/* Additional / moulding */}
      <div className={cardClass}>
        <button
          type="button"
          className="flex w-full items-center justify-between text-left"
          aria-expanded={input.open.additional}
          onClick={() => toggle('additional')}
        >
          <h3 className="text-[15px] font-semibold text-accent">
            Additional size
          </h3>
          <ChevronDown
            className={`h-4 w-4 text-muted-foreground transition-transform ${input.open.additional ? 'rotate-180' : ''}`}
            aria-hidden
          />
        </button>
        {input.open.additional ? (
          <div className="space-y-3 border-t border-border pt-3">
            <NumField
              id="pf-mould"
              label="Frame moulding width"
              value={input.mouldingWidth}
              error={errors.mouldingWidth}
              unit={input.unit}
              onChange={(v) => set({ mouldingWidth: v })}
            />
            <p className="text-[11px] text-muted-foreground">
              Outer size adds moulding on each side of the frame opening. Depth
              follows the picture depth field (no invented moulding depth).
            </p>
          </div>
        ) : null}
      </div>

      {/* Adjustments */}
      <div className={cardClass}>
        <button
          type="button"
          className="flex w-full items-center justify-between text-left"
          aria-expanded={input.open.adjustments}
          onClick={() => toggle('adjustments')}
        >
          <h3 className="text-[15px] font-semibold text-accent">
            Frame adjustments
          </h3>
          <ChevronDown
            className={`h-4 w-4 text-muted-foreground transition-transform ${input.open.adjustments ? 'rotate-180' : ''}`}
            aria-hidden
          />
        </button>
        {input.open.adjustments ? (
          <div className="space-y-3 border-t border-border pt-3">
            <NumField
              id="pf-pc"
              label="Picture fitting clearance"
              value={input.pictureClearance}
              error={errors.pictureClearance}
              unit={input.unit}
              onChange={(v) => set({ pictureClearance: v })}
            />
            <p className="text-[11px] text-muted-foreground">
              Increases the opening around the picture (each side).
            </p>
            <NumField
              id="pf-mc"
              label="Mat clearance"
              value={input.matClearance}
              error={errors.matClearance}
              unit={input.unit}
              onChange={(v) => set({ matClearance: v })}
            />
            <p className="text-[11px] text-muted-foreground">
              Extra space around the mat outer before moulding.
            </p>
            <NumField
              id="pf-fc"
              label="Frame clearance"
              value={input.frameClearance}
              error={errors.frameClearance}
              unit={input.unit}
              onChange={(v) => set({ frameClearance: v })}
            />
            <p className="text-[11px] text-muted-foreground">
              Extra beyond moulding on the outer frame size.
            </p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
