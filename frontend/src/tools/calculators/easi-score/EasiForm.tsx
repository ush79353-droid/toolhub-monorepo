'use client';

import {
  AREA_OPTIONS,
  REGION_LABELS,
  REGIONS,
  SEVERITY_OPTIONS,
} from './calculation';
import type {
  AreaScore,
  EasiFieldErrors,
  EasiInput,
  EasiRegion,
  EasiRegionInput,
  EasiResult,
  SeverityScore,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';

interface Props {
  input: EasiInput;
  errors: EasiFieldErrors;
  result: EasiResult | null;
  answeredRegions: number;
  onChange: (input: EasiInput) => void;
}

const SIGNS: { key: keyof Omit<EasiRegionInput, 'area'>; label: string }[] = [
  { key: 'redness', label: 'Redness' },
  { key: 'thickness', label: 'Thickness' },
  { key: 'scratching', label: 'Scratching / excoriation' },
  { key: 'lichenification', label: 'Lichenification' },
];

export function EasiForm({
  input,
  errors,
  result,
  answeredRegions,
  onChange,
}: Props) {
  const setRegion = (region: EasiRegion, patch: Partial<EasiRegionInput>) => {
    onChange({ ...input, [region]: { ...input[region], ...patch } });
  };

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        EASI = Σ (area × severity × region factor). Severity is the sum of four
        signs (0–3 each). Educational index only — not a diagnosis.
      </p>

      <div>
        <label className={labelClass} htmlFor="easi-age">
          Age
        </label>
        <select
          id="easi-age"
          className={selectClass}
          value={input.ageGroup}
          onChange={(e) =>
            onChange({
              ...input,
              ageGroup: e.target.value as EasiInput['ageGroup'],
            })
          }
        >
          <option value="">Select</option>
          <option value="over8">8 years and over</option>
          <option value="under8">Under 8 years</option>
        </select>
        {errors.ageGroup ? (
          <p className="mt-1 text-xs text-rose-600">{errors.ageGroup}</p>
        ) : null}
      </div>

      {REGIONS.map((region) => (
        <fieldset
          key={region}
          className="space-y-3 rounded-xl border border-border p-3.5"
        >
          <legend className="px-1 text-sm font-semibold text-accent">
            {REGION_LABELS[region]}
          </legend>
          <div>
            <label className={labelClass} htmlFor={`easi-${region}-area`}>
              Area involvement
            </label>
            <select
              id={`easi-${region}-area`}
              className={selectClass}
              value={input[region].area}
              onChange={(e) =>
                setRegion(region, { area: e.target.value as AreaScore })
              }
            >
              {AREA_OPTIONS.map((o) => (
                <option key={o.value || 'select'} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
          {SIGNS.map((s) => (
            <div key={s.key}>
              <label className={labelClass} htmlFor={`easi-${region}-${s.key}`}>
                {s.label}
              </label>
              <select
                id={`easi-${region}-${s.key}`}
                className={selectClass}
                value={input[region][s.key]}
                onChange={(e) =>
                  setRegion(region, {
                    [s.key]: e.target.value as SeverityScore,
                  })
                }
              >
                {SEVERITY_OPTIONS.map((o) => (
                  <option key={o.value || 'select'} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </fieldset>
      ))}

      {result ? (
        <div className="rounded-xl border border-sky-200 bg-sky-50/70 px-4 py-3 text-center text-accent">
          <p className="text-xs font-medium uppercase tracking-wide opacity-80">
            EASI score
          </p>
          <p className="mt-1 text-2xl font-semibold tabular-nums">
            {result.formattedTotal}
            <span className="text-sm font-medium opacity-70"> / 72</span>
          </p>
          <p className="mt-2 text-xs text-muted-foreground">{result.disclaimer}</p>
        </div>
      ) : (
        <p className="text-xs text-muted-foreground">
          {answeredRegions === 0
            ? 'Select age and score all four regions to see EASI (0–72).'
            : `Completed ${answeredRegions} of 4 regions — finish every region.`}
        </p>
      )}
    </div>
  );
}
