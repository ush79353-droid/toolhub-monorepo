'use client';

import {
  BASE_WEIGHT_LABELS,
  type DnaCopyBaseWeight,
  type DnaCopyNumberFieldErrors,
  type DnaCopyNumberInput,
  type DnaCopyNumberResult,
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

const WEIGHTS: DnaCopyBaseWeight[] = ['dsdna', 'ssdna', 'ssrna'];

interface Props {
  input: DnaCopyNumberInput;
  errors: DnaCopyNumberFieldErrors;
  result: DnaCopyNumberResult | null;
  onChange: (input: DnaCopyNumberInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function DnaCopyNumberForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<DnaCopyNumberInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="dcn-c">
            DNA concentration
          </label>
          <div className={shellClass}>
            <input
              id="dcn-c"
              className={inputClass}
              inputMode="decimal"
              value={input.concentrationNgPerUl}
              onChange={(e) => set({ concentrationNgPerUl: e.target.value })}
              aria-invalid={Boolean(errors.concentrationNgPerUl)}
              autoComplete="off"
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              ng/µL
            </span>
          </div>
          <FieldError message={errors.concentrationNgPerUl} />
        </div>

        <div>
          <label className={labelClass} htmlFor="dcn-l">
            Template length
          </label>
          <div className={shellClass}>
            <input
              id="dcn-l"
              className={inputClass}
              inputMode="decimal"
              value={input.templateLengthBp}
              onChange={(e) => set({ templateLengthBp: e.target.value })}
              aria-invalid={Boolean(errors.templateLengthBp)}
              autoComplete="off"
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              bp
            </span>
          </div>
          <FieldError message={errors.templateLengthBp} />
        </div>

        <fieldset>
          <legend className={labelClass}>Base weight</legend>
          <div className="flex flex-col gap-2">
            {WEIGHTS.map((id) => (
              <label
                key={id}
                className="flex items-center gap-2 text-sm text-accent"
              >
                <input
                  type="radio"
                  name="dcn-bw"
                  checked={input.baseWeight === id}
                  onChange={() => set({ baseWeight: id })}
                />
                {BASE_WEIGHT_LABELS[id]}
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label className={labelClass} htmlFor="dcn-exp">
            DNA copies display (×10ⁿ)
          </label>
          <div className="flex gap-2">
            <div className={`${shellClass} flex-1`}>
              <input
                id="dcn-copies"
                className={inputClass}
                readOnly
                value={
                  result ? result.displayMantissa.toFixed(3) : '—'
                }
                aria-label="DNA copies mantissa"
              />
            </div>
            <div className="flex h-11 w-28 items-center rounded-lg border border-border bg-white">
              <span className="pl-2 text-xs text-muted-foreground">×10^</span>
              <input
                id="dcn-exp"
                className="h-11 w-full bg-transparent px-1 text-sm tabular-nums text-accent outline-none"
                inputMode="numeric"
                value={input.resultExponent}
                onChange={(e) => set({ resultExponent: e.target.value })}
                aria-invalid={Boolean(errors.resultExponent)}
                autoComplete="off"
              />
            </div>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">copies/µL</p>
          <FieldError message={errors.resultExponent} />
        </div>
      </div>

      <div className={sectionClass}>
        <label className="flex items-center gap-2 text-sm font-medium text-accent">
          <input
            type="checkbox"
            checked={input.showPcr}
            onChange={(e) => set({ showPcr: e.target.checked })}
          />
          DNA copies per PCR cycle
        </label>

        {input.showPcr ? (
          <div className="space-y-3 pt-1">
            <div>
              <label className={labelClass} htmlFor="dcn-n">
                Number of PCR cycles (n)
              </label>
              <div className={shellClass}>
                <input
                  id="dcn-n"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.pcrCycles}
                  onChange={(e) => set({ pcrCycles: e.target.value })}
                  aria-invalid={Boolean(errors.pcrCycles)}
                  autoComplete="off"
                />
              </div>
              <FieldError message={errors.pcrCycles} />
            </div>
            <div>
              <p className={labelClass}>DNA copies after n cycles</p>
              <div className={readClass}>
                {result?.pcrCopiesAfter != null
                  ? result.pcrCopiesAfter.toExponential(3)
                  : '—'}
              </div>
            </div>
          </div>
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
