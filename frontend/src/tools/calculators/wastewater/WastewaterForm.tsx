'use client';

import type {
  DemandMode,
  WastewaterFieldErrors,
  WastewaterInput,
  WastewaterMode,
  WastewaterResult,
  YesNo,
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
  input: WastewaterInput;
  errors: WastewaterFieldErrors;
  result: WastewaterResult | null;
  onChange: (input: WastewaterInput) => void;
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

function Readout({
  label,
  value,
  unit,
}: {
  label: string;
  value: string;
  unit: string;
}) {
  return (
    <div>
      <p className={labelClass}>{label}</p>
      <div className={readClass}>
        <span className="flex-1">{value}</span>
        <span className="text-xs text-muted-foreground">{unit}</span>
      </div>
    </div>
  );
}

function RadioYesNo({
  name,
  label,
  value,
  onChange,
}: {
  name: string;
  label: string;
  value: YesNo;
  onChange: (v: YesNo) => void;
}) {
  return (
    <fieldset>
      <legend className={labelClass}>{label}</legend>
      <div className="flex gap-4 text-sm text-accent">
        {(['no', 'yes'] as const).map((opt) => (
          <label key={opt} className="inline-flex items-center gap-2">
            <input
              type="radio"
              name={name}
              checked={value === opt}
              onChange={() => onChange(opt)}
            />
            {opt === 'yes' ? 'Yes' : 'No'}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function fmt(n: number | null | undefined): string {
  return n == null ? '—' : String(n);
}

export function WastewaterForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<WastewaterInput>) =>
    onChange({ ...input, ...patch });

  const showFm = input.mode === 'fm' || input.mode === 'everything';
  const showHrt = input.mode === 'hrt' || input.mode === 'everything';
  const showMcrt = input.mode === 'mcrt' || input.mode === 'everything';
  const showSludge = input.mode === 'sludge-age' || input.mode === 'everything';
  const showSvi = input.mode === 'svi' || input.mode === 'everything';
  const showBod = input.demand === 'bod' || input.demand === 'both';
  const showCod = input.demand === 'cod' || input.demand === 'both';
  const showAeration =
    showFm || showHrt || showMcrt || showSludge;

  return (
    <div className="space-y-4">
      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="ww-mode">
            I&apos;d like to find…
          </label>
          <select
            id="ww-mode"
            className={selectClass}
            value={input.mode}
            onChange={(e) => set({ mode: e.target.value as WastewaterMode })}
          >
            <option value="fm">F/M ratio/MLVSS</option>
            <option value="hrt">HRT (hydraulic retention time)</option>
            <option value="mcrt">MCRT (mean cell residence time)</option>
            <option value="sludge-age">Sludge age</option>
            <option value="svi">SVI (sludge volume index)</option>
            <option value="everything">Everything</option>
          </select>
        </div>
        {showFm ? (
          <fieldset>
            <legend className={labelClass}>using…</legend>
            <div className="flex flex-wrap gap-4 text-sm text-accent">
              {(
                [
                  ['bod', 'BOD'],
                  ['cod', 'COD'],
                  ['both', 'Both'],
                ] as const
              ).map(([id, label]) => (
                <label key={id} className="inline-flex items-center gap-2">
                  <input
                    type="radio"
                    name="ww-demand"
                    checked={input.demand === id}
                    onChange={() => set({ demand: id as DemandMode })}
                  />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>
        ) : null}
      </div>

      {showFm ? (
        <div className={sectionClass}>
          <p className="text-[13px] font-medium text-accent">Primary clarifier</p>
          {showBod ? (
            <>
              <Num
                id="ww-ubod"
                label="Average untreated influent BOD"
                value={input.untreatedBodGL}
                unit="g/L"
                onChange={(untreatedBodGL) => set({ untreatedBodGL })}
              />
              <Num
                id="ww-tbod"
                label="Average primary treated BOD"
                value={input.treatedBodGL}
                unit="g/L"
                onChange={(treatedBodGL) => set({ treatedBodGL })}
              />
              <Readout
                label="Effluent BOD"
                value={fmt(result?.primaryEffluentBodGL)}
                unit="g/L"
              />
            </>
          ) : null}
          {showCod ? (
            <>
              <Num
                id="ww-ucod"
                label="Average untreated influent COD"
                value={input.untreatedCodGL}
                unit="g/L"
                onChange={(untreatedCodGL) => set({ untreatedCodGL })}
              />
              <Num
                id="ww-tcod"
                label="Average primary treated COD"
                value={input.treatedCodGL}
                unit="g/L"
                onChange={(treatedCodGL) => set({ treatedCodGL })}
              />
              <Readout
                label="Effluent COD"
                value={fmt(result?.primaryEffluentCodGL)}
                unit="g/L"
              />
            </>
          ) : null}
          <Num
            id="ww-flow"
            label="Effluent flow"
            value={input.effluentFlowM3d}
            unit="m³/day"
            onChange={(effluentFlowM3d) => set({ effluentFlowM3d })}
          />
        </div>
      ) : null}

      {showAeration ? (
        <div className={sectionClass}>
          <p className="text-[13px] font-medium text-accent">Aeration tank</p>
          <RadioYesNo
            name="ww-vol"
            label="Is the volume known?"
            value={input.volumeKnown}
            onChange={(volumeKnown) => set({ volumeKnown })}
          />
          {input.volumeKnown === 'yes' ? (
            <Num
              id="ww-v"
              label="Volume"
              value={input.volumeM3}
              unit="m³"
              onChange={(volumeM3) => set({ volumeM3 })}
            />
          ) : (
            <>
              <Num
                id="ww-l"
                label="Length"
                value={input.lengthM}
                unit="m"
                onChange={(lengthM) => set({ lengthM })}
              />
              <Num
                id="ww-w"
                label="Width"
                value={input.widthM}
                unit="m"
                onChange={(widthM) => set({ widthM })}
              />
              <Num
                id="ww-swd"
                label="Side wall depth"
                value={input.sideWallDepthM}
                unit="m"
                onChange={(sideWallDepthM) => set({ sideWallDepthM })}
              />
              <Num
                id="ww-fb"
                label="Freeboard"
                value={input.freeboardM}
                unit="m"
                onChange={(freeboardM) => set({ freeboardM })}
              />
            </>
          )}
          {showFm && showBod ? (
            <Readout
              label="BOD loading"
              value={fmt(result?.bodLoadKgD)}
              unit="kg/day"
            />
          ) : null}
          {showFm && showCod ? (
            <Readout
              label="COD loading"
              value={fmt(result?.codLoadKgD)}
              unit="kg/day"
            />
          ) : null}
          {showHrt ? (
            <Num
              id="ww-ft"
              label="Flow through"
              value={input.flowThroughM3d}
              unit="m³/day"
              onChange={(flowThroughM3d) => set({ flowThroughM3d })}
            />
          ) : null}
        </div>
      ) : null}

      {showFm ? (
        <div className={sectionClass}>
          <p className="text-[13px] font-medium text-accent">
            {showBod && !showCod
              ? 'BOD calculation'
              : showCod && !showBod
                ? 'COD calculation'
                : 'BOD / COD calculation'}
          </p>
          {showBod ? (
            <>
              <Num
                id="ww-fmb"
                label="F/M ratio (BOD)"
                value={input.fmBod}
                unit=""
                onChange={(fmBod) => set({ fmBod })}
              />
              <Num
                id="ww-mlvb"
                label="MLVSS concentration (BOD)"
                value={input.mlvssBodGL}
                unit="g/L"
                onChange={(mlvssBodGL) => set({ mlvssBodGL })}
              />
              <Readout
                label="MLVSS weight (BOD)"
                value={fmt(result?.mlvssBodKg)}
                unit="kg"
              />
            </>
          ) : null}
          {showCod ? (
            <>
              <Num
                id="ww-fmc"
                label="F/M ratio (COD)"
                value={input.fmCod}
                unit=""
                onChange={(fmCod) => set({ fmCod })}
              />
              <Num
                id="ww-mlvc"
                label="MLVSS concentration (COD)"
                value={input.mlvssCodGL}
                unit="g/L"
                onChange={(mlvssCodGL) => set({ mlvssCodGL })}
              />
              <Readout
                label="MLVSS weight (COD)"
                value={fmt(result?.mlvssCodKg)}
                unit="kg"
              />
            </>
          ) : null}
        </div>
      ) : null}

      {showMcrt ? (
        <div className={sectionClass}>
          <p className="text-[13px] font-medium text-accent">
            Secondary clarifiers / MCRT
          </p>
          <Num
            id="ww-mlss"
            label="MLSS"
            value={input.mlssGL}
            unit="g/L"
            onChange={(mlssGL) => set({ mlssGL })}
          />
          <RadioYesNo
            name="ww-cvol"
            label="Is clarifier volume known?"
            value={input.clarifierVolumeKnown}
            onChange={(clarifierVolumeKnown) => set({ clarifierVolumeKnown })}
          />
          {input.clarifierVolumeKnown === 'yes' ? (
            <Num
              id="ww-cv"
              label="Clarifier volume"
              value={input.clarifierVolumeM3}
              unit="m³"
              onChange={(clarifierVolumeM3) => set({ clarifierVolumeM3 })}
            />
          ) : (
            <>
              <Num
                id="ww-cl"
                label="Clarifier length"
                value={input.clarifierLengthM}
                unit="m"
                onChange={(clarifierLengthM) => set({ clarifierLengthM })}
              />
              <Num
                id="ww-cw"
                label="Clarifier width"
                value={input.clarifierWidthM}
                unit="m"
                onChange={(clarifierWidthM) => set({ clarifierWidthM })}
              />
              <Num
                id="ww-cswd"
                label="Clarifier side wall depth"
                value={input.clarifierSideWallDepthM}
                unit="m"
                onChange={(clarifierSideWallDepthM) =>
                  set({ clarifierSideWallDepthM })
                }
              />
              <Num
                id="ww-cfb"
                label="Clarifier freeboard"
                value={input.clarifierFreeboardM}
                unit="m"
                onChange={(clarifierFreeboardM) => set({ clarifierFreeboardM })}
              />
            </>
          )}
          <Num
            id="ww-qe"
            label="Effluent SS flow"
            value={input.effluentSsFlowM3d}
            unit="m³/day"
            onChange={(effluentSsFlowM3d) => set({ effluentSsFlowM3d })}
          />
          <Num
            id="ww-ess"
            label="Effluent SS"
            value={input.effluentSsGL}
            unit="g/L"
            onChange={(effluentSsGL) => set({ effluentSsGL })}
          />
          <Num
            id="ww-qw"
            label="Wasted flow"
            value={input.wastedFlowM3d}
            unit="m³/day"
            onChange={(wastedFlowM3d) => set({ wastedFlowM3d })}
          />
          <Num
            id="ww-wss"
            label="Wasted sludge SS"
            value={input.wastedSsGL}
            unit="g/L"
            onChange={(wastedSsGL) => set({ wastedSsGL })}
          />
          <Readout label="MCRT" value={fmt(result?.mcrtDays)} unit="days" />
        </div>
      ) : null}

      {showSludge ? (
        <div className={sectionClass}>
          <p className="text-[13px] font-medium text-accent">Sludge age</p>
          {!showMcrt ? (
            <Num
              id="ww-mlss2"
              label="MLSS"
              value={input.mlssGL}
              unit="g/L"
              onChange={(mlssGL) => set({ mlssGL })}
            />
          ) : null}
          {!showFm ? (
            <Num
              id="ww-flow2"
              label="Effluent flow"
              value={input.effluentFlowM3d}
              unit="m³/day"
              onChange={(effluentFlowM3d) => set({ effluentFlowM3d })}
            />
          ) : null}
          <Num
            id="ww-pss"
            label="Primary clarifier effluent SS"
            value={input.primaryEffluentSsGL}
            unit="g/L"
            onChange={(primaryEffluentSsGL) => set({ primaryEffluentSsGL })}
          />
          <Readout
            label="Sludge age"
            value={fmt(result?.sludgeAgeDays)}
            unit="days"
          />
        </div>
      ) : null}

      {showSvi ? (
        <div className={sectionClass}>
          <p className="text-[13px] font-medium text-accent">
            Laboratory calculations
          </p>
          {!showMcrt && !showSludge ? (
            <Num
              id="ww-mlss3"
              label="MLSS"
              value={input.mlssGL}
              unit="g/L"
              onChange={(mlssGL) => set({ mlssGL })}
            />
          ) : null}
          <Num
            id="ww-set"
            label="Settled solids"
            value={input.settledSolidsMlL}
            unit="mL/L"
            onChange={(settledSolidsMlL) => set({ settledSolidsMlL })}
          />
          <Readout label="SVI" value={fmt(result?.svi)} unit="" />
        </div>
      ) : null}

      {showHrt ? (
        <Readout label="HRT" value={fmt(result?.hrtDays)} unit="days" />
      ) : null}

      {result ? (
        <p className="text-sm text-muted-foreground">{result.interpretation}</p>
      ) : null}
      {errors.form ? <FieldError message={errors.form} /> : null}
      {result ? (
        <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
      ) : null}
    </div>
  );
}
