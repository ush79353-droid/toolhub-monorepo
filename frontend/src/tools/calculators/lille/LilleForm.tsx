'use client';

import { LilleResults } from './LilleResults';
import {
  convertAlbuminDisplay,
  convertBilirubinDisplay,
  convertCreatinineDisplay,
} from './validation';
import type {
  AlbuminUnit,
  BilirubinUnit,
  CreatinineUnit,
  LilleFieldErrors,
  LilleInput,
  LilleResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 shrink-0 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

interface Props {
  input: LilleInput;
  errors: LilleFieldErrors;
  result: LilleResult | null;
  onChange: (input: LilleInput) => void;
}

export function LilleForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<LilleInput>) => onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Louvet Lille model for severe alcohol-associated hepatitis on
        corticosteroids (day-0 and day-7 bilirubin). Educational — not a
        treatment order.
      </p>

      <div>
        <label className={labelClass} htmlFor="lille-age">
          Age
        </label>
        <div className={shellClass}>
          <input
            id="lille-age"
            className={inputClass}
            inputMode="decimal"
            value={input.ageYears}
            onChange={(e) => set({ ageYears: e.target.value })}
            aria-invalid={Boolean(errors.ageYears)}
            autoComplete="off"
          />
          <span className="pr-3 text-xs text-muted-foreground">years</span>
        </div>
        {errors.ageYears ? (
          <p className="mt-1 text-xs text-rose-600">{errors.ageYears}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="lille-pt">
          PT (prothrombin time)
        </label>
        <div className={shellClass}>
          <input
            id="lille-pt"
            className={inputClass}
            inputMode="decimal"
            value={input.ptSec}
            onChange={(e) => set({ ptSec: e.target.value })}
            aria-invalid={Boolean(errors.ptSec)}
            autoComplete="off"
          />
          <span className="pr-3 text-xs text-muted-foreground">sec</span>
        </div>
        {errors.ptSec ? (
          <p className="mt-1 text-xs text-rose-600">{errors.ptSec}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="lille-cr">
          Creatinine
        </label>
        <div className="flex gap-2">
          <div className={shellClass}>
            <input
              id="lille-cr"
              className={inputClass}
              inputMode="decimal"
              value={input.creatinine}
              onChange={(e) => set({ creatinine: e.target.value })}
              aria-invalid={Boolean(errors.creatinine)}
              autoComplete="off"
            />
          </div>
          <select
            aria-label="Creatinine unit"
            className={selectClass}
            value={input.creatinineUnit}
            onChange={(e) => {
              const next = e.target.value as CreatinineUnit;
              set({
                creatinineUnit: next,
                creatinine: convertCreatinineDisplay(
                  input.creatinine,
                  input.creatinineUnit,
                  next,
                ),
              });
            }}
          >
            <option value="mg/dL">mg/dL</option>
            <option value="umol/L">µmol/L</option>
          </select>
        </div>
        {errors.creatinine ? (
          <p className="mt-1 text-xs text-rose-600">{errors.creatinine}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="lille-alb">
          Albumin (day 0)
        </label>
        <div className="flex gap-2">
          <div className={shellClass}>
            <input
              id="lille-alb"
              className={inputClass}
              inputMode="decimal"
              value={input.albumin}
              onChange={(e) => set({ albumin: e.target.value })}
              aria-invalid={Boolean(errors.albumin)}
              autoComplete="off"
            />
          </div>
          <select
            aria-label="Albumin unit"
            className={selectClass}
            value={input.albuminUnit}
            onChange={(e) => {
              const next = e.target.value as AlbuminUnit;
              set({
                albuminUnit: next,
                albumin: convertAlbuminDisplay(
                  input.albumin,
                  input.albuminUnit,
                  next,
                ),
              });
            }}
          >
            <option value="g/L">g/L</option>
            <option value="g/dL">g/dL</option>
          </select>
        </div>
        {errors.albumin ? (
          <p className="mt-1 text-xs text-rose-600">{errors.albumin}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="lille-b0">
          Bilirubin (day 0)
        </label>
        <div className="flex gap-2">
          <div className={shellClass}>
            <input
              id="lille-b0"
              className={inputClass}
              inputMode="decimal"
              value={input.bilirubinDay0}
              onChange={(e) => set({ bilirubinDay0: e.target.value })}
              aria-invalid={Boolean(errors.bilirubinDay0)}
              autoComplete="off"
            />
          </div>
          <select
            aria-label="Bilirubin unit"
            className={selectClass}
            value={input.bilirubinUnit}
            onChange={(e) => {
              const next = e.target.value as BilirubinUnit;
              set({
                bilirubinUnit: next,
                bilirubinDay0: convertBilirubinDisplay(
                  input.bilirubinDay0,
                  input.bilirubinUnit,
                  next,
                ),
                bilirubinDay7: convertBilirubinDisplay(
                  input.bilirubinDay7,
                  input.bilirubinUnit,
                  next,
                ),
              });
            }}
          >
            <option value="umol/L">µmol/L</option>
            <option value="mg/dL">mg/dL</option>
          </select>
        </div>
        {errors.bilirubinDay0 ? (
          <p className="mt-1 text-xs text-rose-600">{errors.bilirubinDay0}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="lille-b7">
          Bilirubin (day 7)
        </label>
        <div className="flex gap-2">
          <div className={shellClass}>
            <input
              id="lille-b7"
              className={inputClass}
              inputMode="decimal"
              value={input.bilirubinDay7}
              onChange={(e) => set({ bilirubinDay7: e.target.value })}
              aria-invalid={Boolean(errors.bilirubinDay7)}
              autoComplete="off"
            />
          </div>
          <span className="flex h-11 items-center px-2 text-xs text-muted-foreground">
            {input.bilirubinUnit === 'umol/L' ? 'µmol/L' : 'mg/dL'}
          </span>
        </div>
        {errors.bilirubinDay7 ? (
          <p className="mt-1 text-xs text-rose-600">{errors.bilirubinDay7}</p>
        ) : null}
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      <LilleResults result={result} />
    </div>
  );
}
