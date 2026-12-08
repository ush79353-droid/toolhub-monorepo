'use client';

import {
  SYSTEMS,
  type DryerSystemId,
  type HandDryingFootprintFieldErrors,
  type HandDryingFootprintInput,
  type HandDryingFootprintResult,
  type NeedMode,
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
  input: HandDryingFootprintInput;
  errors: HandDryingFootprintFieldErrors;
  result: HandDryingFootprintResult | null;
  onChange: (input: HandDryingFootprintInput) => void;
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
  unit?: string;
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

export function HandDryingFootprintForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<HandDryingFootprintInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <div className={sectionClass}>
        <fieldset>
          <legend className={labelClass}>Use</legend>
          <div className="flex flex-wrap gap-4 text-sm text-accent">
            {(
              [
                ['office', 'Office / public spaces'],
                ['individual', 'Individual needs'],
              ] as const
            ).map(([id, label]) => (
              <label key={id} className="inline-flex items-center gap-2">
                <input
                  type="radio"
                  name="hdf-need"
                  checked={input.needMode === id}
                  onChange={() => set({ needMode: id as NeedMode })}
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
        <div>
          <label className={labelClass} htmlFor="hdf-system">
            Hand drying system
          </label>
          <select
            id="hdf-system"
            className={selectClass}
            value={input.systemId}
            onChange={(e) =>
              set({ systemId: e.target.value as DryerSystemId })
            }
          >
            {SYSTEMS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>

        {input.needMode === 'office' ? (
          <>
            <Num
              id="hdf-staff"
              label="Number of staff"
              value={input.officeStaff}
              onChange={(v) => set({ officeStaff: v })}
            />
            <Num
              id="hdf-staff-times"
              label="Hand drying frequency (staff)"
              value={input.staffTimes}
              unit="/day"
              onChange={(v) => set({ staffTimes: v })}
            />
            <Num
              id="hdf-cust"
              label="Customers"
              value={input.customers}
              onChange={(v) => set({ customers: v })}
            />
            <Num
              id="hdf-cust-times"
              label="Hand drying frequency (customers)"
              value={input.customerTimes}
              unit="/day"
              onChange={(v) => set({ customerTimes: v })}
            />
            <Num
              id="hdf-days"
              label="Workdays per year"
              value={input.workdays}
              onChange={(v) => set({ workdays: v })}
            />
          </>
        ) : (
          <Num
            id="hdf-washes"
            label="Hand washes per year"
            value={input.individualWashes}
            onChange={(v) => set({ individualWashes: v })}
          />
        )}

        {input.systemId === 'paper_virgin' ||
        input.systemId === 'paper_recycled' ? (
          <Num
            id="hdf-towels"
            label="Towels per dry"
            value={input.towelsPerDry}
            onChange={(v) => set({ towelsPerDry: v })}
          />
        ) : null}
      </div>

      {result ? (
        <div className={sectionClass}>
          {result.towelsPerDay != null ? (
            <div>
              <p className={labelClass}>Total towels per day</p>
              <div className={readClass}>{result.towelsPerDay}</div>
            </div>
          ) : null}
          {result.towelsPerYear != null ? (
            <div>
              <p className={labelClass}>Total towels per year</p>
              <div className={readClass}>
                {result.towelsPerYear.toLocaleString()}
              </div>
            </div>
          ) : null}
          <div>
            <p className={labelClass}>Carbon footprint</p>
            <div className={readClass}>
              <span className="flex-1">{result.carbonKgPerYear}</span>
              <span className="text-xs text-muted-foreground">kg CO₂e/year</span>
            </div>
          </div>
          <div>
            <p className={labelClass}>Trees needed to absorb it</p>
            <div className={readClass}>{result.treesToAbsorb}</div>
          </div>
          {result.treesCutPerYear != null ? (
            <div>
              <p className={labelClass}>Trees cut for paper production</p>
              <div className={readClass}>{result.treesCutPerYear}</div>
            </div>
          ) : null}
          <p className="text-sm text-accent">{result.interpretation}</p>
          <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
        </div>
      ) : null}

      <FieldError message={errors.form} />
    </div>
  );
}
