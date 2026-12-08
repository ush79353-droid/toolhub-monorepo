'use client';

import {
  IN_TO_CM,
  SEED_TYPES,
  SEEDLING_TYPES,
  type VegetableSeedFieldErrors,
  type VegetableSeedInput,
  type VegetableSeedResult,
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
  input: VegetableSeedInput;
  errors: VegetableSeedFieldErrors;
  result: VegetableSeedResult | null;
  onChange: (input: VegetableSeedInput) => void;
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
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  unit: string;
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
        {unit ? (
          <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
            {unit}
          </span>
        ) : null}
      </div>
    </div>
  );
}

export function VegetableSeedForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<VegetableSeedInput>) =>
    onChange({ ...input, ...patch });

  const setSeedType = (seedTypeId: string) => {
    const t = SEED_TYPES.find((s) => s.id === seedTypeId);
    if (!t || t.inches == null) {
      set({ seedTypeId });
      return;
    }
    set({
      seedTypeId,
      seedDistanceCm: String(Math.round(t.inches * IN_TO_CM * 100) / 100),
    });
  };

  const setSeedlingType = (seedlingTypeId: string) => {
    const t = SEEDLING_TYPES.find((s) => s.id === seedlingTypeId);
    if (!t || t.inches == null) {
      set({ seedlingTypeId });
      return;
    }
    set({
      seedlingTypeId,
      seedlingDistanceCm: String(Math.round(t.inches * IN_TO_CM * 100) / 100),
    });
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={sectionClass}>
        <p className="text-[13px] font-semibold text-accent">
          Spacing for seeds
        </p>
        <div>
          <label className={labelClass} htmlFor="vs-seed">
            Type of seed
          </label>
          <select
            id="vs-seed"
            className={selectClass}
            value={input.seedTypeId}
            onChange={(e) => setSeedType(e.target.value)}
          >
            {SEED_TYPES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>
        <Num
          id="vs-len"
          label="Length of row"
          value={input.rowLengthCm}
          unit="cm"
          onChange={(v) => set({ rowLengthCm: v })}
        />
        <Num
          id="vs-rows"
          label="No. of rows"
          value={input.rowCount}
          unit=""
          onChange={(v) => set({ rowCount: v })}
        />
        <Num
          id="vs-dist"
          label="Seed distance"
          value={input.seedDistanceCm}
          unit="cm"
          onChange={(v) => set({ seedDistanceCm: v })}
        />
        <div>
          <p className={labelClass}>No. of seeds</p>
          <div className={readClass}>
            {result ? result.seedCount.toLocaleString() : '—'}
          </div>
        </div>
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-semibold text-accent">
          Spacing for seedlings
        </p>
        <div>
          <label className={labelClass} htmlFor="vs-sdl">
            Seedling type
          </label>
          <select
            id="vs-sdl"
            className={selectClass}
            value={input.seedlingTypeId}
            onChange={(e) => setSeedlingType(e.target.value)}
          >
            {SEEDLING_TYPES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>
        <Num
          id="vs-slen"
          label="Length of row"
          value={input.seedlingRowLengthCm}
          unit="cm"
          onChange={(v) => set({ seedlingRowLengthCm: v })}
        />
        <Num
          id="vs-srows"
          label="No. of rows"
          value={input.seedlingRowCount}
          unit=""
          onChange={(v) => set({ seedlingRowCount: v })}
        />
        <Num
          id="vs-sdist"
          label="Seedling distance"
          value={input.seedlingDistanceCm}
          unit="cm"
          onChange={(v) => set({ seedlingDistanceCm: v })}
        />
        <div>
          <p className={labelClass}>No. of seedlings</p>
          <div className={readClass}>
            {result ? result.seedlingCount.toLocaleString() : '—'}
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
