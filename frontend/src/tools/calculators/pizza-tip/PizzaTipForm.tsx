'use client';

import type { ReactNode } from 'react';
import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import type { SupportedCurrency } from '@/tools/shared/currency';
import { calculateTipAmount, formatMoney } from './calculation';
import {
  GUIDANCE_NOTE,
  type PizzaTipFieldErrors,
  type PizzaTipInput,
  type PizzaTipResult,
  type ServiceQuality,
  type YesNo,
} from './types';
import { SERVICE_OPTIONS } from './tip-policy';
import {
  applyCustomTipChoice,
  applyServiceOrDeliveryChange,
} from './validation';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const outClass =
  'rounded-lg border border-border bg-muted/30 px-3 py-2.5 text-sm text-accent';

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function Section({
  title,
  open,
  onToggle,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <div className={sectionClass}>
      <button
        type="button"
        className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
        onClick={onToggle}
        aria-expanded={open}
      >
        {title}
        <span className="text-xs font-normal text-muted-foreground">
          {open ? 'Hide' : 'Show'}
        </span>
      </button>
      {open ? <div className="mt-3 space-y-3">{children}</div> : null}
    </div>
  );
}

function RadioRow({
  name,
  label,
  value,
  options,
  onChange,
}: {
  name: string;
  label: string;
  value: string;
  options: readonly { id: string; label: string }[];
  onChange: (id: string) => void;
}) {
  return (
    <fieldset>
      <legend className={labelClass}>{label}</legend>
      <div className="flex flex-wrap gap-3">
        {options.map((o) => (
          <label
            key={o.id}
            className="flex items-center gap-2 text-sm text-accent"
          >
            <input
              type="radio"
              name={name}
              checked={value === o.id}
              onChange={() => onChange(o.id)}
            />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

interface Props {
  input: PizzaTipInput;
  errors: PizzaTipFieldErrors;
  result: PizzaTipResult | null;
  onChange: (next: PizzaTipInput) => void;
}

export function PizzaTipForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<PizzaTipInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        {GUIDANCE_NOTE}
      </p>
      {errors.form ? <FieldError message={errors.form} /> : null}

      <Section
        title="Bill and delivery"
        open={input.billOpen}
        onToggle={() => set({ billOpen: !input.billOpen })}
      >
        <div>
          <label className={labelClass} htmlFor="pt-people">
            Number of people eating
          </label>
          <input
            id="pt-people"
            type="text"
            inputMode="numeric"
            className={inputClass}
            value={input.people}
            onChange={(e) => set({ people: e.target.value })}
            aria-invalid={Boolean(errors.people)}
          />
          <FieldError message={errors.people} />
        </div>

        <div>
          <label className={labelClass} htmlFor="pt-bill">
            Bill
          </label>
          <input
            id="pt-bill"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.bill}
            onChange={(e) => set({ bill: e.target.value })}
            aria-invalid={Boolean(errors.bill)}
          />
          <div className="mt-2">
            <CurrencySelect
              id="pt-currency"
              value={input.currency}
              onChange={(currency: SupportedCurrency) => set({ currency })}
              showDenominationNote
            />
          </div>
          <FieldError message={errors.bill} />
        </div>

        <div>
          <label className={labelClass} htmlFor="pt-service">
            Service
          </label>
          <select
            id="pt-service"
            className={inputClass}
            value={input.service}
            onChange={(e) =>
              onChange(
                applyServiceOrDeliveryChange(input, {
                  service: e.target.value as ServiceQuality,
                })
              )
            }
          >
            {SERVICE_OPTIONS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </div>

        <RadioRow
          name="pt-delivered"
          label="Is your pizza being delivered?"
          value={input.delivered}
          options={[
            { id: 'yes', label: 'Yes' },
            { id: 'no', label: 'No' },
          ]}
          onChange={(delivered) =>
            onChange(
              applyServiceOrDeliveryChange(input, {
                delivered: delivered as YesNo,
              })
            )
          }
        />

        <div>
          <p className={labelClass}>Recommended tip</p>
          <div className={outClass}>
            {result
              ? `${result.recommendedPercent}% → ${formatMoney(calculateTipAmount(result.bill, result.recommendedPercent), result.currency)}`
              : '—'}
          </div>
          <p className="mt-1 text-[11px] text-muted-foreground">
            Service base + 3 pp when delivered.
          </p>
        </div>

        <RadioRow
          name="pt-custom"
          label="Leave a custom tip?"
          value={input.customTip}
          options={[
            { id: 'sure', label: 'Sure!' },
            { id: 'nah', label: 'Nah' },
          ]}
          onChange={(customTip) =>
            onChange(
              applyCustomTipChoice(
                input,
                customTip as PizzaTipInput['customTip']
              )
            )
          }
        />

        <div>
          <label className={labelClass} htmlFor="pt-tip">
            Tip percentage
          </label>
          <div className="relative">
            <input
              id="pt-tip"
              type="text"
              inputMode="decimal"
              className={`${inputClass} pr-8`}
              value={input.tipPercent}
              onChange={(e) => set({ tipPercent: e.target.value })}
              disabled={input.customTip === 'nah'}
              aria-invalid={Boolean(errors.tipPercent)}
            />
            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
              %
            </span>
          </div>
          <FieldError message={errors.tipPercent} />
        </div>

        <div>
          <p className={labelClass}>Total</p>
          <div className={`${outClass} text-base font-semibold`}>
            {result ? formatMoney(result.total, result.currency) : '—'}
          </div>
          {result ? (
            <p className="mt-1 text-xs text-muted-foreground">
              Tip {formatMoney(result.tipAmount, result.currency)} (
              {result.tipPercent}%)
            </p>
          ) : null}
        </div>
      </Section>

      <Section
        title="Division of payment"
        open={input.splitOpen}
        onToggle={() => set({ splitOpen: !input.splitOpen })}
      >
        <RadioRow
          name="pt-split"
          label="Splitting the bill equally?"
          value={input.splitEqually}
          options={[
            { id: 'yes', label: 'Yes' },
            { id: 'no', label: 'No' },
          ]}
          onChange={(splitEqually) =>
            set({ splitEqually: splitEqually as YesNo })
          }
        />
        {input.splitEqually === 'yes' ? (
          <div className={`${outClass} space-y-1.5`}>
            <p>
              Cost per person:{' '}
              <strong>
                {result?.costPerPerson != null
                  ? formatMoney(result.costPerPerson, result.currency)
                  : '—'}
              </strong>
            </p>
            <p>
              Tip per person:{' '}
              <strong>
                {result?.tipPerPerson != null
                  ? formatMoney(result.tipPerPerson, result.currency)
                  : '—'}
              </strong>
            </p>
          </div>
        ) : (
          <p className="text-xs text-muted-foreground">
            Equal-split amounts are hidden while splitting is off. Total and tip
            still update above.
          </p>
        )}
      </Section>
    </div>
  );
}
