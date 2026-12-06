'use client';

import { NafldFibrosisResults } from './NafldFibrosisResults';
import {
  convertAlbuminDisplay,
  convertHeightDisplay,
  convertWeightDisplay,
} from './validation';
import type {
  AlbuminUnit,
  HeightUnit,
  NafldFibrosisFieldErrors,
  NafldFibrosisInput,
  NafldFibrosisResult,
  WeightUnit,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 shrink-0 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

interface Props {
  input: NafldFibrosisInput;
  errors: NafldFibrosisFieldErrors;
  result: NafldFibrosisResult | null;
  onChange: (input: NafldFibrosisInput) => void;
}

export function NafldFibrosisForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<NafldFibrosisInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Angulo NAFLD Fibrosis Score (NFS). Educational noninvasive fibrosis risk
        index — not a diagnosis. Historical NAFLD title; modern term often MASLD.
      </p>

      <p className="text-[13px] font-semibold text-accent">Personal details</p>

      <div>
        <label className={labelClass} htmlFor="nfs-age">
          Age
        </label>
        <div className={shellClass}>
          <input
            id="nfs-age"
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
        <label className={labelClass} htmlFor="nfs-height">
          Height
        </label>
        <div className="flex gap-2">
          <div className={shellClass}>
            <input
              id="nfs-height"
              className={inputClass}
              inputMode="decimal"
              value={input.height}
              onChange={(e) => set({ height: e.target.value })}
              aria-invalid={Boolean(errors.height)}
              autoComplete="off"
            />
          </div>
          <select
            aria-label="Height unit"
            className={selectClass}
            value={input.heightUnit}
            onChange={(e) => {
              const next = e.target.value as HeightUnit;
              set({
                heightUnit: next,
                height: convertHeightDisplay(
                  input.height,
                  input.heightUnit,
                  next,
                ),
              });
            }}
          >
            <option value="m">m</option>
            <option value="cm">cm</option>
            <option value="ft">ft</option>
          </select>
        </div>
        {errors.height ? (
          <p className="mt-1 text-xs text-rose-600">{errors.height}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="nfs-weight">
          Weight
        </label>
        <div className="flex gap-2">
          <div className={shellClass}>
            <input
              id="nfs-weight"
              className={inputClass}
              inputMode="decimal"
              value={input.weight}
              onChange={(e) => set({ weight: e.target.value })}
              aria-invalid={Boolean(errors.weight)}
              autoComplete="off"
            />
          </div>
          <select
            aria-label="Weight unit"
            className={selectClass}
            value={input.weightUnit}
            onChange={(e) => {
              const next = e.target.value as WeightUnit;
              set({
                weightUnit: next,
                weight: convertWeightDisplay(
                  input.weight,
                  input.weightUnit,
                  next,
                ),
              });
            }}
          >
            <option value="kg">kg</option>
            <option value="lb">lb</option>
          </select>
        </div>
        {errors.weight ? (
          <p className="mt-1 text-xs text-rose-600">{errors.weight}</p>
        ) : null}
      </div>

      <label className="flex items-center gap-2 text-sm text-accent">
        <input
          type="checkbox"
          className="h-4 w-4"
          checked={input.ifgOrDiabetes}
          onChange={(e) => set({ ifgOrDiabetes: e.target.checked })}
        />
        IFG or diabetes — Yes
      </label>

      <p className="text-[13px] font-semibold text-accent">Laboratory</p>

      <div>
        <label className={labelClass} htmlFor="nfs-ast">
          AST
        </label>
        <div className={shellClass}>
          <input
            id="nfs-ast"
            className={inputClass}
            inputMode="decimal"
            value={input.ast}
            onChange={(e) => set({ ast: e.target.value })}
            aria-invalid={Boolean(errors.ast)}
            autoComplete="off"
          />
          <span className="pr-3 text-xs text-muted-foreground">U/L</span>
        </div>
        {errors.ast ? (
          <p className="mt-1 text-xs text-rose-600">{errors.ast}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="nfs-alt">
          ALT
        </label>
        <div className={shellClass}>
          <input
            id="nfs-alt"
            className={inputClass}
            inputMode="decimal"
            value={input.alt}
            onChange={(e) => set({ alt: e.target.value })}
            aria-invalid={Boolean(errors.alt)}
            autoComplete="off"
          />
          <span className="pr-3 text-xs text-muted-foreground">U/L</span>
        </div>
        {errors.alt ? (
          <p className="mt-1 text-xs text-rose-600">{errors.alt}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="nfs-plt">
          Platelet count
        </label>
        <div className={shellClass}>
          <input
            id="nfs-plt"
            className={inputClass}
            inputMode="decimal"
            value={input.platelets}
            onChange={(e) => set({ platelets: e.target.value })}
            aria-invalid={Boolean(errors.platelets)}
            autoComplete="off"
          />
          <span className="pr-3 text-xs text-muted-foreground">×10⁹/L</span>
        </div>
        {errors.platelets ? (
          <p className="mt-1 text-xs text-rose-600">{errors.platelets}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="nfs-alb">
          Albumin
        </label>
        <div className="flex gap-2">
          <div className={shellClass}>
            <input
              id="nfs-alb"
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
            <option value="g/dL">g/dL</option>
            <option value="g/L">g/L</option>
          </select>
        </div>
        {errors.albumin ? (
          <p className="mt-1 text-xs text-rose-600">{errors.albumin}</p>
        ) : null}
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      <NafldFibrosisResults result={result} />
    </div>
  );
}
