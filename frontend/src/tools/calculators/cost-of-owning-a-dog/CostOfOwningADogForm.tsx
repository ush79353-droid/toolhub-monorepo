'use client';

import {
  defaultsForSize,
  type CostOfOwningADogFieldErrors,
  type CostOfOwningADogInput,
  type CostOfOwningADogResult,
  type DogSize,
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
const radioRow = 'flex flex-wrap gap-4 text-sm text-accent';

interface Props {
  input: CostOfOwningADogInput;
  errors: CostOfOwningADogFieldErrors;
  result: CostOfOwningADogResult | null;
  onChange: (input: CostOfOwningADogInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

function MoneyField({
  id,
  label,
  value,
  error,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  error?: string;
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
          aria-invalid={Boolean(error)}
          autoComplete="off"
        />
        <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
          PKR
        </span>
      </div>
      <FieldError message={error} />
    </div>
  );
}

const SIZES: { value: DogSize; label: string }[] = [
  { value: 'small', label: 'Small' },
  { value: 'medium', label: 'Medium' },
  { value: 'large', label: 'Large' },
];

export function CostOfOwningADogForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<CostOfOwningADogInput>) =>
    onChange({ ...input, ...patch });

  const setSize = (size: DogSize) => {
    const next = defaultsForSize(size);
    onChange({
      ...next,
      // Keep shared edits when only size-dependent Omni fields refresh.
      vaccination: input.vaccination,
      dentalCare: input.dentalCare,
      fleaControl: input.fleaControl,
      heartworm: input.heartworm,
      wellness: input.wellness,
      neutering: input.neutering,
      treats: input.treats,
      groomingVisits: input.groomingVisits,
      groomingEquipment: input.groomingEquipment,
      leash: input.leash,
      bowls: input.bowls,
      toys: input.toys,
      size,
      kibble: next.kibble,
      groomingService: next.groomingService,
      bedding: next.bedding,
      crate: next.crate,
    });
  };

  const money = (n: number | undefined) =>
    n == null ? '—' : `${n.toFixed(2)} PKR`;

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={sectionClass}>
        <fieldset>
          <legend className={labelClass}>Your dog&apos;s size</legend>
          <div className={radioRow} role="radiogroup" aria-label="Dog size">
            {SIZES.map((s) => (
              <label key={s.value} className="inline-flex items-center gap-2">
                <input
                  type="radio"
                  name="dog-cost-size"
                  checked={input.size === s.value}
                  onChange={() => setSize(s.value)}
                />
                {s.label}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-semibold text-accent">Medical expenses</p>
        <MoneyField
          id="dog-cost-vax"
          label="Vaccination"
          value={input.vaccination}
          error={errors.vaccination}
          onChange={(v) => set({ vaccination: v })}
        />
        <MoneyField
          id="dog-cost-dental"
          label="Dental care"
          value={input.dentalCare}
          error={errors.dentalCare}
          onChange={(v) => set({ dentalCare: v })}
        />
        <MoneyField
          id="dog-cost-flea"
          label="Flea and tick control"
          value={input.fleaControl}
          error={errors.fleaControl}
          onChange={(v) => set({ fleaControl: v })}
        />
        <MoneyField
          id="dog-cost-hw"
          label="Heartworm prevention"
          value={input.heartworm}
          error={errors.heartworm}
          onChange={(v) => set({ heartworm: v })}
        />
        <MoneyField
          id="dog-cost-well"
          label="Wellness check-ups"
          value={input.wellness}
          error={errors.wellness}
          onChange={(v) => set({ wellness: v })}
        />
        <MoneyField
          id="dog-cost-neuter"
          label="Neutering/spaying"
          value={input.neutering}
          error={errors.neutering}
          onChange={(v) => set({ neutering: v })}
        />
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-semibold text-accent">Food</p>
        <MoneyField
          id="dog-cost-treats"
          label="Treats (including dental chews)"
          value={input.treats}
          error={errors.treats}
          onChange={(v) => set({ treats: v })}
        />
        <MoneyField
          id="dog-cost-kibble"
          label="Kibble"
          value={input.kibble}
          error={errors.kibble}
          onChange={(v) => set({ kibble: v })}
        />
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-semibold text-accent">Grooming</p>
        <MoneyField
          id="dog-cost-groom"
          label="Grooming service"
          value={input.groomingService}
          error={errors.groomingService}
          onChange={(v) => set({ groomingService: v })}
        />
        <div>
          <label className={labelClass} htmlFor="dog-cost-visits">
            Number of grooming appointments per year
          </label>
          <div className={shellClass}>
            <input
              id="dog-cost-visits"
              className={inputClass}
              inputMode="numeric"
              value={input.groomingVisits}
              onChange={(e) => set({ groomingVisits: e.target.value })}
              aria-invalid={Boolean(errors.groomingVisits)}
              autoComplete="off"
            />
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            Coat and breed affect how often grooming is needed.
          </p>
          <FieldError message={errors.groomingVisits} />
        </div>
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-semibold text-accent">Equipment</p>
        <MoneyField
          id="dog-cost-crate"
          label="Crate"
          value={input.crate}
          error={errors.crate}
          onChange={(v) => set({ crate: v })}
        />
        <MoneyField
          id="dog-cost-bed"
          label="Bedding"
          value={input.bedding}
          error={errors.bedding}
          onChange={(v) => set({ bedding: v })}
        />
        <MoneyField
          id="dog-cost-gear"
          label="Grooming equipment"
          value={input.groomingEquipment}
          error={errors.groomingEquipment}
          onChange={(v) => set({ groomingEquipment: v })}
        />
        <MoneyField
          id="dog-cost-leash"
          label="Leash, collar, identity tag"
          value={input.leash}
          error={errors.leash}
          onChange={(v) => set({ leash: v })}
        />
        <MoneyField
          id="dog-cost-bowls"
          label="Bowls"
          value={input.bowls}
          error={errors.bowls}
          onChange={(v) => set({ bowls: v })}
        />
        <MoneyField
          id="dog-cost-toys"
          label="Toys"
          value={input.toys}
          error={errors.toys}
          onChange={(v) => set({ toys: v })}
        />
      </div>

      <div className={sectionClass}>
        <div>
          <p className={labelClass}>Total price of medical expenses</p>
          <div className={readClass}>{money(result?.medicalTotal)}</div>
        </div>
        <div>
          <p className={labelClass}>Total price of grooming</p>
          <div className={readClass}>{money(result?.groomingTotal)}</div>
        </div>
        <div>
          <p className={labelClass}>Total price of food</p>
          <div className={readClass}>{money(result?.foodTotal)}</div>
        </div>
        <div>
          <p className={labelClass}>Total price of equipment</p>
          <div className={readClass}>{money(result?.equipmentTotal)}</div>
        </div>
        <div>
          <p className={labelClass}>Total price of owning a dog</p>
          <div className={readClass}>{money(result?.grandTotal)}</div>
        </div>
        {result ? (
          <p className="text-xs leading-relaxed text-muted-foreground">
            {result.interpretation} {result.disclaimer}
          </p>
        ) : null}
      </div>
    </div>
  );
}
