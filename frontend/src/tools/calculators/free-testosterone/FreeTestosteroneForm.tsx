'use client';

import {
  albuminFromMolPerL,
  albuminToMolPerL,
  shbgFromMolPerL,
  shbgToMolPerL,
  testosteroneFromMolPerL,
  testosteroneToMolPerL,
} from './calculation';
import { FreeTestosteroneResults } from './FreeTestosteroneResults';
import type {
  AlbuminUnit,
  FreeTestosteroneFieldErrors,
  FreeTestosteroneInput,
  FreeTestosteroneResult,
  ShbgUnit,
  TestosteroneUnit,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const unitClass =
  'h-11 shrink-0 border-l border-border bg-muted/40 px-2 text-xs text-accent outline-none';

interface Props {
  input: FreeTestosteroneInput;
  errors: FreeTestosteroneFieldErrors;
  result: FreeTestosteroneResult | null;
  onChange: (input: FreeTestosteroneInput) => void;
}

function formatForUnit(value: number, digits: number): string {
  return String(Math.round(value * 10 ** digits) / 10 ** digits);
}

export function FreeTestosteroneForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Vermeulen 1999 mass-action model. Albumin defaults to 4.3 g/dL.
        Changing units preserves the physical amount.
      </p>

      <div>
        <label className={labelClass} htmlFor="ft-albumin">
          Albumin
        </label>
        <div className={shellClass}>
          <input
            id="ft-albumin"
            className={inputClass}
            inputMode="decimal"
            value={input.albumin}
            onChange={(e) =>
              onChange({ ...input, albumin: e.target.value })
            }
            aria-invalid={Boolean(errors.albumin)}
            autoComplete="off"
          />
          <select
            className={unitClass}
            value={input.albuminUnit}
            aria-label="Albumin unit"
            onChange={(e) => {
              const unit = e.target.value as AlbuminUnit;
              const n = Number(input.albumin.replace(/,/g, ''));
              if (Number.isFinite(n) && input.albumin.trim() !== '') {
                const mol = albuminToMolPerL(n, input.albuminUnit);
                const next = albuminFromMolPerL(mol, unit);
                onChange({
                  ...input,
                  albuminUnit: unit,
                  albumin: formatForUnit(next, 2),
                });
              } else {
                onChange({ ...input, albuminUnit: unit });
              }
            }}
          >
            <option value="g/dL">g/dL</option>
            <option value="g/L">g/L</option>
          </select>
        </div>
        {errors.albumin ? (
          <p className="mt-1 text-xs text-rose-600">{errors.albumin}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="ft-tt">
          Total testosterone
        </label>
        <div className={shellClass}>
          <input
            id="ft-tt"
            className={inputClass}
            inputMode="decimal"
            value={input.totalTestosterone}
            onChange={(e) =>
              onChange({ ...input, totalTestosterone: e.target.value })
            }
            aria-invalid={Boolean(errors.totalTestosterone)}
            autoComplete="off"
          />
          <select
            className={unitClass}
            value={input.testosteroneUnit}
            aria-label="Total testosterone unit"
            onChange={(e) => {
              const unit = e.target.value as TestosteroneUnit;
              const n = Number(input.totalTestosterone.replace(/,/g, ''));
              if (
                Number.isFinite(n) &&
                input.totalTestosterone.trim() !== ''
              ) {
                const mol = testosteroneToMolPerL(n, input.testosteroneUnit);
                const next = testosteroneFromMolPerL(mol, unit);
                onChange({
                  ...input,
                  testosteroneUnit: unit,
                  totalTestosterone: formatForUnit(next, 2),
                });
              } else {
                onChange({ ...input, testosteroneUnit: unit });
              }
            }}
          >
            <option value="ng/dL">ng/dL</option>
            <option value="nmol/L">nmol/L</option>
            <option value="ng/mL">ng/mL</option>
          </select>
        </div>
        {errors.totalTestosterone ? (
          <p className="mt-1 text-xs text-rose-600">
            {errors.totalTestosterone}
          </p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="ft-shbg">
          SHBG
        </label>
        <div className={shellClass}>
          <input
            id="ft-shbg"
            className={inputClass}
            inputMode="decimal"
            value={input.shbg}
            onChange={(e) => onChange({ ...input, shbg: e.target.value })}
            aria-invalid={Boolean(errors.shbg)}
            autoComplete="off"
          />
          <select
            className={unitClass}
            value={input.shbgUnit}
            aria-label="SHBG unit"
            onChange={(e) => {
              const unit = e.target.value as ShbgUnit;
              const n = Number(input.shbg.replace(/,/g, ''));
              if (Number.isFinite(n) && input.shbg.trim() !== '') {
                const mol = shbgToMolPerL(n, input.shbgUnit);
                const next = shbgFromMolPerL(mol, unit);
                onChange({
                  ...input,
                  shbgUnit: unit,
                  shbg: formatForUnit(next, 2),
                });
              } else {
                onChange({ ...input, shbgUnit: unit });
              }
            }}
          >
            <option value="nmol/L">nmol/L</option>
            <option value="µg/mL">µg/mL</option>
          </select>
        </div>
        {errors.shbg ? (
          <p className="mt-1 text-xs text-rose-600">{errors.shbg}</p>
        ) : null}
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      <FreeTestosteroneResults result={result} />
    </div>
  );
}
