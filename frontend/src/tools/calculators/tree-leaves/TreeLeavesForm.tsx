'use client';

import { SPECIES, type TreeLeavesFieldErrors, type TreeLeavesInput, type TreeLeavesResult } from './types';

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
  input: TreeLeavesInput;
  errors: TreeLeavesFieldErrors;
  result: TreeLeavesResult | null;
  onChange: (input: TreeLeavesInput) => void;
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

export function TreeLeavesForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<TreeLeavesInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={sectionClass}>
        <p className="text-[13px] font-semibold text-accent">
          How many leaves are on a tree?
        </p>
        <div>
          <label className={labelClass} htmlFor="tl-species">
            Tree species
          </label>
          <select
            id="tl-species"
            className={selectClass}
            value={input.speciesId}
            onChange={(e) => set({ speciesId: e.target.value })}
          >
            {SPECIES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>
        {input.speciesId === 'custom' ? (
          <Num
            id="tl-lai"
            label="Custom LAI"
            value={input.customLai}
            unit=""
            onChange={(v) => set({ customLai: v })}
          />
        ) : null}
        <Num
          id="tl-plate-d"
          label="Plate diameter"
          value={input.plateDiameterCm}
          unit="cm"
          onChange={(v) => set({ plateDiameterCm: v })}
        />
        <Num
          id="tl-plate-n"
          label="Number of leaves on a plate"
          value={input.plateLeaves}
          unit=""
          onChange={(v) => set({ plateLeaves: v })}
        />
        <Num
          id="tl-crown"
          label="Tree crown projection diameter"
          value={input.canopyDiameterM}
          unit="m"
          onChange={(v) => set({ canopyDiameterM: v })}
        />
        <div>
          <p className={labelClass}>Number of leaves on a tree</p>
          <div className={readClass}>
            {result ? result.leavesOnTree.toLocaleString() : '—'}
          </div>
        </div>
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-semibold text-accent">
          How many bags do you need?
        </p>
        <Num
          id="tl-trees"
          label="Number of trees"
          value={input.numberOfTrees}
          unit=""
          onChange={(v) => set({ numberOfTrees: v })}
        />
        <Num
          id="tl-sq-d"
          label="Squashed ball diameter"
          value={input.squashedBallDiameterCm}
          unit="cm"
          onChange={(v) => set({ squashedBallDiameterCm: v })}
        />
        <Num
          id="tl-sq-n"
          label="Number of squashed leaves"
          value={input.squashedLeaves}
          unit=""
          onChange={(v) => set({ squashedLeaves: v })}
        />
        <Num
          id="tl-bag-v"
          label="Bag volume"
          value={input.bagVolumeL}
          unit="L"
          onChange={(v) => set({ bagVolumeL: v })}
        />
        <Num
          id="tl-mass"
          label="Average mass of one leaf"
          value={input.massOfLeafG}
          unit="g"
          onChange={(v) => set({ massOfLeafG: v })}
        />
        <div>
          <p className={labelClass}>Bags needed</p>
          <div className={readClass}>
            {result?.bagsNeeded != null ? result.bagsNeeded.toFixed(2) : '—'}
          </div>
        </div>
        <div>
          <p className={labelClass}>Total mass of leaves</p>
          <div className={readClass}>
            {result?.totalMassKg != null
              ? `${result.totalMassKg.toFixed(3)} kg`
              : '—'}
          </div>
        </div>
        <div>
          <p className={labelClass}>Weight of one bag</p>
          <div className={readClass}>
            {result?.bagWeightKg != null
              ? `${result.bagWeightKg.toFixed(3)} kg`
              : '—'}
          </div>
        </div>
      </div>

      <div className={sectionClass}>
        <label className="inline-flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.showPile}
            onChange={(e) => set({ showPile: e.target.checked })}
          />
          How many leaves are in a pile?
        </label>
        {input.showPile ? (
          <>
            <Num
              id="tl-small-d"
              label="Small pile diameter"
              value={input.smallPileDiameterCm}
              unit="cm"
              onChange={(v) => set({ smallPileDiameterCm: v })}
            />
            <Num
              id="tl-small-n"
              label="Leaves in small pile"
              value={input.smallPileLeaves}
              unit=""
              onChange={(v) => set({ smallPileLeaves: v })}
            />
            <Num
              id="tl-pile-d"
              label="Pile diameter"
              value={input.pileDiameterM}
              unit="m"
              onChange={(v) => set({ pileDiameterM: v })}
            />
            <Num
              id="tl-pile-h"
              label="Pile height"
              value={input.pileHeightM}
              unit="m"
              onChange={(v) => set({ pileHeightM: v })}
            />
            <div>
              <p className={labelClass}>Leaves in pile</p>
              <div className={readClass}>
                {result?.pileLeaves != null
                  ? result.pileLeaves.toLocaleString()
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
