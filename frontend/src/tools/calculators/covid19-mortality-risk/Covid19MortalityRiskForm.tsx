'use client';

import type {
  ChartMode,
  Covid19MortalityRiskFieldErrors,
  Covid19MortalityRiskInput,
  Covid19MortalityRiskResult,
  Sex,
  YesNo,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const sectionClass =
  'space-y-3.5 rounded-xl border border-border bg-white p-3.5 sm:p-4';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';

interface FormProps {
  input: Covid19MortalityRiskInput;
  errors: Covid19MortalityRiskFieldErrors;
  result: Covid19MortalityRiskResult | null;
  onChange: (input: Covid19MortalityRiskInput) => void;
}

export function Covid19MortalityRiskForm({
  input,
  errors,
  result,
  onChange,
}: FormProps) {
  const set = (patch: Partial<Covid19MortalityRiskInput>) =>
    onChange({ ...input, ...patch });

  const maxCfr = result
    ? Math.max(...result.chartBars.map((b) => b.cfrPercent), 1)
    : 1;

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2.5 text-xs leading-relaxed text-amber-950">
        Early-2020 China CDC data may no longer match current figures. Marginal
        CFRs are shown separately and are not multiplied into a personal
        forecast.
      </p>

      <section className={sectionClass} aria-label="Demographics">
        <div>
          <label className={labelClass} htmlFor="cmr-age">
            Your age
          </label>
          <div className="relative">
            <input
              id="cmr-age"
              type="number"
              inputMode="decimal"
              min={0}
              max={120}
              step="any"
              className={inputClass}
              value={input.ageRaw}
              onChange={(e) => set({ ageRaw: e.target.value })}
            />
            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
              years
            </span>
          </div>
          {errors.ageRaw ? (
            <p className="mt-1 text-xs text-destructive">{errors.ageRaw}</p>
          ) : null}
        </div>
        <fieldset>
          <legend className={labelClass}>Sex</legend>
          <div className="flex gap-4">
            <Radio
              name="cmr-sex"
              label="Female"
              checked={input.sex === 'female'}
              onChange={() => set({ sex: 'female' as Sex })}
            />
            <Radio
              name="cmr-sex"
              label="Male"
              checked={input.sex === 'male'}
              onChange={() => set({ sex: 'male' as Sex })}
            />
          </div>
        </fieldset>
      </section>

      <details open className={`group ${sectionClass}`}>
        <summary className="cursor-pointer list-none text-sm font-semibold text-accent [&::-webkit-details-marker]:hidden">
          Your health — What illnesses do you suffer from?
        </summary>
        <div className="mt-3 space-y-3">
          <YesNo
            legend="Cardiovascular disease"
            name="cmr-cvd"
            value={input.cardiovascular}
            onChange={(v) => set({ cardiovascular: v })}
          />
          <YesNo
            legend="Diabetes"
            name="cmr-dm"
            value={input.diabetes}
            onChange={(v) => set({ diabetes: v })}
          />
          <YesNo
            legend="Chronic respiratory disease"
            name="cmr-resp"
            value={input.respiratory}
            onChange={(v) => set({ respiratory: v })}
          />
          <YesNo
            legend="Hypertension"
            name="cmr-htn"
            value={input.hypertension}
            onChange={(v) => set({ hypertension: v })}
          />
          <YesNo
            legend="Malignant disease"
            name="cmr-ca"
            value={input.malignancy}
            onChange={(v) => set({ malignancy: v })}
          />
        </div>
      </details>

      {result ? (
        <section className={sectionClass} aria-label="Results">
          <h3 className="text-sm font-semibold text-accent">
            Factors that increase your COVID-19 death risk
          </h3>
          <ul className="space-y-2 text-sm text-accent">
            {result.notes.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>

          <fieldset className="mt-3">
            <legend className={labelClass}>
              I want to see death rate chart by:
            </legend>
            <div className="flex flex-wrap gap-3">
              {(
                [
                  ['age', 'Age'],
                  ['sex', 'Sex'],
                  ['comorbidities', 'Comorbidities'],
                ] as const
              ).map(([value, label]) => (
                <Radio
                  key={value}
                  name="cmr-chart"
                  label={label}
                  checked={input.chartMode === value}
                  onChange={() => set({ chartMode: value as ChartMode })}
                />
              ))}
            </div>
          </fieldset>

          <div className="mt-4" role="img" aria-label="Death rate bar chart">
            <p className="mb-2 text-xs text-muted-foreground">Death rate [%]</p>
            <div className="flex h-40 items-end gap-1.5 border-b border-border pb-1">
              {result.chartBars.map((b) => (
                <div
                  key={b.label}
                  className="flex min-w-0 flex-1 flex-col items-center gap-1"
                >
                  <span className="text-[10px] tabular-nums text-muted-foreground">
                    {b.cfrPercent}
                  </span>
                  <div
                    className={`w-full rounded-t ${
                      b.highlight ? 'bg-primary' : 'bg-sky-400/80'
                    }`}
                    style={{
                      height: `${Math.max(4, (b.cfrPercent / maxCfr) * 100)}%`,
                    }}
                    title={`${b.label}: ${b.cfrPercent}%`}
                  />
                  <span className="max-w-full truncate text-[9px] text-muted-foreground">
                    {b.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <caption className="mb-2 text-left text-[13px] font-medium text-accent">
                Accessible CFR table (selected chart)
              </caption>
              <thead>
                <tr className="border-b border-border">
                  <th className="py-1.5 pr-2">Category</th>
                  <th className="py-1.5 pr-2">CFR %</th>
                  <th className="py-1.5 pr-2">Deaths</th>
                  <th className="py-1.5">Cases</th>
                </tr>
              </thead>
              <tbody>
                {result.chartBars.map((b) => (
                  <tr
                    key={b.label}
                    className={`border-b border-border/60 ${
                      b.highlight ? 'bg-sky-50/80' : ''
                    }`}
                  >
                    <td className="py-1.5 pr-2">{b.label}</td>
                    <td className="py-1.5 pr-2 tabular-nums">{b.cfrPercent}</td>
                    <td className="py-1.5 pr-2 tabular-nums">
                      {b.deaths ?? '—'}
                    </td>
                    <td className="py-1.5 tabular-nums">{b.cases ?? '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
        </section>
      ) : null}
    </form>
  );
}

function YesNo({
  legend,
  name,
  value,
  onChange,
}: {
  legend: string;
  name: string;
  value: YesNo;
  onChange: (v: YesNo) => void;
}) {
  return (
    <fieldset>
      <legend className={labelClass}>{legend}</legend>
      <div className="flex gap-4">
        <Radio
          name={name}
          label="Yes"
          checked={value === 'yes'}
          onChange={() => onChange('yes')}
        />
        <Radio
          name={name}
          label="No"
          checked={value === 'no'}
          onChange={() => onChange('no')}
        />
      </div>
    </fieldset>
  );
}

function Radio({
  name,
  label,
  checked,
  onChange,
}: {
  name: string;
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
      <input
        type="radio"
        name={name}
        className="h-4 w-4 accent-primary"
        checked={checked}
        onChange={onChange}
      />
      {label}
    </label>
  );
}
