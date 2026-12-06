'use client';

import type {
  FabricMode,
  FrenchDrainFieldErrors,
  FrenchDrainInput,
  FrenchDrainResult,
  PipeSchedule,
} from './types';
import { defaultOdCm } from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const unitClass =
  'shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground';
const resultRowClass =
  'flex items-baseline justify-between gap-3 border-b border-border/60 py-2 last:border-0';

interface Props {
  input: FrenchDrainInput;
  errors: FrenchDrainFieldErrors;
  result: FrenchDrainResult | null;
  onChange: (input: FrenchDrainInput) => void;
}

export function FrenchDrainForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<FrenchDrainInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Estimate French drain trench volume, gravel (pipe excluded), fabric, and
        perforated pipe count. Educational only.
      </p>

      <label className="flex items-center gap-2 text-sm text-accent">
        <input
          type="checkbox"
          checked={input.withPerforatedPipe}
          onChange={(e) => set({ withPerforatedPipe: e.target.checked })}
        />
        With perforated drain pipe?
      </label>

      <div>
        <label className={labelClass} htmlFor="fd-fabric">
          Filter fabric
        </label>
        <div className={shellClass}>
          <select
            id="fd-fabric"
            className={`${inputClass} appearance-none`}
            value={input.fabric}
            onChange={(e) => set({ fabric: e.target.value as FabricMode })}
          >
            <option value="none">No fabric</option>
            <option value="entire">Entire trench</option>
            <option value="around_pipe">Around pipe</option>
            <option value="top">Top of gravel</option>
          </select>
        </div>
      </div>

      <p className="text-[13px] font-semibold text-accent">Trench</p>
      <div>
        <label className={labelClass} htmlFor="fd-width">
          Trench width
        </label>
        <div className={shellClass}>
          <input
            id="fd-width"
            className={inputClass}
            inputMode="decimal"
            value={input.trenchWidthCm}
            onChange={(e) => set({ trenchWidthCm: e.target.value })}
            autoComplete="off"
          />
          <span className={unitClass}>cm</span>
        </div>
        {errors.trenchWidthCm ? (
          <p className="mt-1 text-xs text-rose-600">{errors.trenchWidthCm}</p>
        ) : null}
      </div>
      <div>
        <label className={labelClass} htmlFor="fd-depth">
          Trench depth
        </label>
        <div className={shellClass}>
          <input
            id="fd-depth"
            className={inputClass}
            inputMode="decimal"
            value={input.trenchDepthCm}
            onChange={(e) => set({ trenchDepthCm: e.target.value })}
            autoComplete="off"
          />
          <span className={unitClass}>cm</span>
        </div>
        {errors.trenchDepthCm ? (
          <p className="mt-1 text-xs text-rose-600">{errors.trenchDepthCm}</p>
        ) : null}
      </div>
      <div>
        <label className={labelClass} htmlFor="fd-length">
          Trench length
        </label>
        <div className={shellClass}>
          <input
            id="fd-length"
            className={inputClass}
            inputMode="decimal"
            value={input.trenchLengthM}
            onChange={(e) => set({ trenchLengthM: e.target.value })}
            autoComplete="off"
          />
          <span className={unitClass}>m</span>
        </div>
        {errors.trenchLengthM ? (
          <p className="mt-1 text-xs text-rose-600">{errors.trenchLengthM}</p>
        ) : null}
      </div>
      <div className={resultRowClass}>
        <span className="text-sm text-muted-foreground">Trench volume</span>
        <span className="tabular-nums text-accent">
          {result ? `${result.trenchVolumeM3} m³` : '—'}
        </span>
      </div>

      {input.withPerforatedPipe ? (
        <>
          <p className="text-[13px] font-semibold text-accent">
            Drain pipe details
          </p>
          <div>
            <label className={labelClass} htmlFor="fd-sch">
              Pipe schedule
            </label>
            <div className={shellClass}>
              <select
                id="fd-sch"
                className={`${inputClass} appearance-none`}
                value={input.pipeSchedule}
                onChange={(e) => {
                  const pipeSchedule = e.target.value as PipeSchedule;
                  set({
                    pipeSchedule,
                    outsideDiameterCm: String(defaultOdCm(pipeSchedule)),
                  });
                }}
              >
                <option value="sch40">Schedule 40 perforated PVC</option>
                <option value="sdr35">SDR35 PVC sewer drain</option>
              </select>
            </div>
          </div>
          <div>
            <label className={labelClass} htmlFor="fd-od">
              Outside diameter (4″ default)
            </label>
            <div className={shellClass}>
              <input
                id="fd-od"
                className={inputClass}
                inputMode="decimal"
                value={input.outsideDiameterCm}
                onChange={(e) => set({ outsideDiameterCm: e.target.value })}
                autoComplete="off"
              />
              <span className={unitClass}>cm</span>
            </div>
            {errors.outsideDiameterCm ? (
              <p className="mt-1 text-xs text-rose-600">
                {errors.outsideDiameterCm}
              </p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="fd-std">
              Standard pipe length
            </label>
            <div className={shellClass}>
              <input
                id="fd-std"
                className={inputClass}
                inputMode="decimal"
                value={input.standardPipeLengthM}
                onChange={(e) => set({ standardPipeLengthM: e.target.value })}
                autoComplete="off"
              />
              <span className={unitClass}>m</span>
            </div>
            {errors.standardPipeLengthM ? (
              <p className="mt-1 text-xs text-rose-600">
                {errors.standardPipeLengthM}
              </p>
            ) : null}
          </div>
          <div className={resultRowClass}>
            <span className="text-sm text-muted-foreground">
              Total drain pipe length
            </span>
            <span className="tabular-nums text-accent">
              {result ? `${result.pipeLengthM} m` : '—'}
            </span>
          </div>
          <div className={resultRowClass}>
            <span className="text-sm text-muted-foreground">
              Quantity of pipes needed
            </span>
            <span className="tabular-nums text-accent">
              {result?.pipesNeeded != null ? result.pipesNeeded : '—'}
            </span>
          </div>
        </>
      ) : null}

      <div>
        <label className={labelClass} htmlFor="fd-waste">
          Gravel wastage
        </label>
        <div className={shellClass}>
          <input
            id="fd-waste"
            className={inputClass}
            inputMode="decimal"
            value={input.gravelWastePercent}
            onChange={(e) => set({ gravelWastePercent: e.target.value })}
            autoComplete="off"
          />
          <span className={unitClass}>%</span>
        </div>
        {errors.gravelWastePercent ? (
          <p className="mt-1 text-xs text-rose-600">
            {errors.gravelWastePercent}
          </p>
        ) : null}
      </div>

      {input.fabric === 'entire' ? (
        <div>
          <label className={labelClass} htmlFor="fd-overlap">
            Fabric overlap
          </label>
          <div className={shellClass}>
            <input
              id="fd-overlap"
              className={inputClass}
              inputMode="decimal"
              value={input.fabricOverlapCm}
              onChange={(e) => set({ fabricOverlapCm: e.target.value })}
              autoComplete="off"
            />
            <span className={unitClass}>cm</span>
          </div>
          {errors.fabricOverlapCm ? (
            <p className="mt-1 text-xs text-rose-600">{errors.fabricOverlapCm}</p>
          ) : null}
        </div>
      ) : null}

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Total gravel volume</span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result ? `${result.gravelVolumeM3} m³` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Filter fabric area</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.fabricAreaM2} m²` : '—'}
          </span>
        </div>
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}
      {result ? (
        <p className="text-xs leading-relaxed text-muted-foreground">
          {result.interpretation} {result.disclaimer}
        </p>
      ) : null}
    </div>
  );
}
