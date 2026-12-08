'use client';

import type {
  AlleleCount,
  HardyWeinbergFieldErrors,
  HardyWeinbergInput,
  HardyWeinbergResult,
  HweMode,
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
const radioRowClass = 'flex flex-wrap gap-3 text-sm text-accent';

interface Props {
  input: HardyWeinbergInput;
  errors: HardyWeinbergFieldErrors;
  result: HardyWeinbergResult | null;
  onChange: (input: HardyWeinbergInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

function FreqField({
  id,
  label,
  value,
  onChange,
  error,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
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
      </div>
      <FieldError message={error} />
    </div>
  );
}

export function HardyWeinbergEquilibriumForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<HardyWeinbergInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">
          What do you want to calculate?
        </p>
        <div className={radioRowClass} role="radiogroup">
          {(
            [
              ['genotypes', 'Genotype frequencies'],
              ['carrier', 'Carrier frequency and disease risk'],
            ] as const
          ).map(([v, label]) => (
            <label key={v} className="inline-flex items-center gap-2">
              <input
                type="radio"
                name="hwe-mode"
                checked={input.mode === v}
                onChange={() => set({ mode: v as HweMode })}
              />
              {label}
            </label>
          ))}
        </div>
      </div>

      {input.mode === 'genotypes' ? (
        <div className={sectionClass}>
          <p className="text-sm font-semibold text-accent">Allele count</p>
          <div className={radioRowClass} role="radiogroup">
            {([2, 3, 4, 5] as const).map((n) => (
              <label key={n} className="inline-flex items-center gap-2">
                <input
                  type="radio"
                  name="hwe-n"
                  checked={input.alleleCount === n}
                  onChange={() => set({ alleleCount: n as AlleleCount })}
                />
                {n} alleles
              </label>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            Allele frequencies must sum to 1.
          </p>
          <FreqField
            id="hwe-p"
            label="p"
            value={input.p}
            onChange={(p) => set({ p })}
            error={errors.p}
          />
          <FreqField
            id="hwe-q"
            label="q"
            value={input.q}
            onChange={(q) => set({ q })}
            error={errors.q}
          />
          {input.alleleCount >= 3 ? (
            <FreqField
              id="hwe-r"
              label="r"
              value={input.r}
              onChange={(r) => set({ r })}
              error={errors.r}
            />
          ) : null}
          {input.alleleCount >= 4 ? (
            <FreqField
              id="hwe-s"
              label="s"
              value={input.s}
              onChange={(s) => set({ s })}
              error={errors.s}
            />
          ) : null}
          {input.alleleCount >= 5 ? (
            <FreqField
              id="hwe-t"
              label="t"
              value={input.t}
              onChange={(t) => set({ t })}
              error={errors.t}
            />
          ) : null}
        </div>
      ) : (
        <div className={sectionClass}>
          <div>
            <label className={labelClass} htmlFor="hwe-n">
              Disease occurrence (1 in N)
            </label>
            <div className={shellClass}>
              <span className="shrink-0 border-r border-border px-2.5 text-xs text-muted-foreground">
                1 in
              </span>
              <input
                id="hwe-n"
                className={inputClass}
                inputMode="decimal"
                value={input.diseaseOneInN}
                onChange={(e) => set({ diseaseOneInN: e.target.value })}
                aria-invalid={Boolean(errors.diseaseOneInN)}
                autoComplete="off"
              />
            </div>
            <FieldError message={errors.diseaseOneInN} />
          </div>
        </div>
      )}

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Results</p>
        {result?.mode === 'carrier' ? (
          <>
            <div>
              <p className={labelClass}>Carrier frequency</p>
              <div className={readClass}>
                {result.carrierFrequency != null
                  ? `${result.carrierFrequency} (${result.carrierPercent}%)`
                  : '—'}
              </div>
            </div>
            <div>
              <p className={labelClass}>About 1 in</p>
              <div className={readClass}>
                {result.carrierOneIn != null ? String(result.carrierOneIn) : '—'}
              </div>
            </div>
          </>
        ) : null}
        {result?.genotypes.map((g) => (
          <div key={g.label}>
            <p className={labelClass}>{g.label}</p>
            <div className={readClass}>{g.frequency}</div>
          </div>
        )) ?? (
          <div className={readClass}>—</div>
        )}
      </div>

      {result ? (
        <div className="rounded-xl border border-border bg-white p-3 text-sm text-muted-foreground sm:p-4">
          <p className="font-medium text-accent">{result.interpretation}</p>
          <p className="mt-2 text-xs">{result.disclaimer}</p>
        </div>
      ) : null}
    </div>
  );
}
