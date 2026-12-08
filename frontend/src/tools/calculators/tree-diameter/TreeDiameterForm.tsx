'use client';

import type {
  TreeDiameterFieldErrors,
  TreeDiameterInput,
  TreeDiameterResult,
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

interface Props {
  input: TreeDiameterInput;
  errors: TreeDiameterFieldErrors;
  result: TreeDiameterResult | null;
  onChange: (input: TreeDiameterInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

function CircField({
  id,
  label,
  value,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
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
          autoComplete="off"
        />
        <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
          cm
        </span>
      </div>
    </div>
  );
}

export function TreeDiameterForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<TreeDiameterInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={sectionClass}>
        <p className="text-[13px] font-semibold text-accent">
          Single-stemmed tree
        </p>
        <CircField
          id="td-circ"
          label="Circumference"
          value={input.circumferenceCm}
          onChange={(v) => set({ circumferenceCm: v })}
        />
        <div>
          <p className={labelClass}>Diameter</p>
          <div className={readClass}>
            {result ? `${result.diameterCm.toFixed(4)} cm` : '—'}
          </div>
        </div>
        <label className="inline-flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.showBarkSingle}
            onChange={(e) => set({ showBarkSingle: e.target.checked })}
          />
          Bark details (single)
        </label>
        {input.showBarkSingle ? (
          <>
            <CircField
              id="td-bark"
              label="Bark thickness"
              value={input.barkThicknessCm}
              onChange={(v) => set({ barkThicknessCm: v })}
            />
            <div>
              <p className={labelClass}>Diameter under bark</p>
              <div className={readClass}>
                {result?.diameterUnderBarkCm != null
                  ? `${result.diameterUnderBarkCm.toFixed(4)} cm`
                  : '—'}
              </div>
            </div>
          </>
        ) : null}
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-semibold text-accent">
          Multi-stemmed tree
        </p>
        <p className="text-xs text-muted-foreground">
          Measure up to 6 most important stems. Leave zero if you have fewer
          stems.
        </p>
        {(
          [
            ['stem1', '1st stem circumference'],
            ['stem2', '2nd stem circumference'],
            ['stem3', '3rd stem circumference'],
            ['stem4', '4th stem circumference'],
            ['stem5', '5th stem circumference'],
            ['stem6', '6th stem circumference'],
          ] as const
        ).map(([key, label]) => (
          <CircField
            key={key}
            id={`td-${key}`}
            label={label}
            value={input[key]}
            onChange={(v) => set({ [key]: v })}
          />
        ))}
        <div>
          <p className={labelClass}>Diameter</p>
          <div className={readClass}>
            {result ? `${result.multiDiameterCm.toFixed(4)} cm` : '—'}
          </div>
        </div>
        <label className="inline-flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.showBarkMulti}
            onChange={(e) => set({ showBarkMulti: e.target.checked })}
          />
          Bark details (multi)
        </label>
        {input.showBarkMulti ? (
          <>
            <CircField
              id="td-bark-m"
              label="Bark thickness"
              value={input.barkThicknessMultiCm}
              onChange={(v) => set({ barkThicknessMultiCm: v })}
            />
            <div>
              <p className={labelClass}>Diameter under bark</p>
              <div className={readClass}>
                {result?.multiDiameterUnderBarkCm != null
                  ? `${result.multiDiameterUnderBarkCm.toFixed(4)} cm`
                  : '—'}
              </div>
            </div>
          </>
        ) : null}
      </div>

      {result ? (
        <p className="text-xs leading-relaxed text-muted-foreground">
          {result.interpretation} {result.disclaimer}
        </p>
      ) : null}
    </div>
  );
}
