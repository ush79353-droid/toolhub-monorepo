'use client';

import type { ReactNode } from 'react';
import { ChevronDown, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import {
  CURRENCY_DENOMINATION_NOTE,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { formatMoney } from './calculation';
import {
  CATEGORIES,
  CATEGORY_LABELS,
  createExpenseItem,
  type BackToSchoolFieldErrors,
  type BackToSchoolInput,
  type BackToSchoolResult,
  type CostFrequency,
  type ExpenseCategory,
  type SchoolExpenseItem,
  type SectionId,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

function FieldShell({
  error,
  children,
}: {
  error?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring ${
        error ? 'border-rose-400' : ''
      }`}
    >
      {children}
    </div>
  );
}

function Section({
  id,
  title,
  open,
  total,
  currency,
  onToggle,
  children,
}: {
  id: SectionId;
  title: string;
  open: boolean;
  total?: string;
  currency?: SupportedCurrency;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <div className="rounded-xl border border-border bg-white">
      <button
        type="button"
        id={`bts-sec-${id}`}
        aria-expanded={open}
        aria-controls={`bts-panel-${id}`}
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-2 px-3 py-3 text-left"
      >
        <span className="text-sm font-semibold text-accent">{title}</span>
        <span className="flex items-center gap-2">
          {total != null && currency ? (
            <span className="text-xs tabular-nums text-muted-foreground">
              {formatMoney(Number(total), currency)}
            </span>
          ) : null}
          <ChevronDown
            className={`h-4 w-4 text-muted-foreground transition-transform ${
              open ? 'rotate-180' : ''
            }`}
          />
        </span>
      </button>
      {open ? (
        <div
          id={`bts-panel-${id}`}
          role="region"
          aria-labelledby={`bts-sec-${id}`}
          className="space-y-3 border-t border-border px-3 py-3"
        >
          {children}
        </div>
      ) : null}
    </div>
  );
}

interface BackToSchoolFormProps {
  input: BackToSchoolInput;
  errors: BackToSchoolFieldErrors;
  result: BackToSchoolResult | null;
  onChange: (next: BackToSchoolInput) => void;
}

export function BackToSchoolForm({
  input,
  errors,
  result,
  onChange,
}: BackToSchoolFormProps) {
  const set = (patch: Partial<BackToSchoolInput>) =>
    onChange({ ...input, ...patch });

  const toggle = (id: SectionId) =>
    set({
      openSections: {
        ...input.openSections,
        [id]: !input.openSections[id],
      },
    });

  const updateItem = (id: string, patch: Partial<SchoolExpenseItem>) => {
    set({
      items: input.items.map((it) =>
        it.id === id ? { ...it, ...patch } : it,
      ),
    });
  };

  const addItem = (category: ExpenseCategory) => {
    set({
      items: [
        ...input.items,
        createExpenseItem({
          name: `New ${CATEGORY_LABELS[category].split(' ')[0]!.toLowerCase()} item`,
          category,
          quantity: '1',
          unitPrice: '0',
        }),
      ],
      openSections: { ...input.openSections, [category]: true },
    });
  };

  const removeItem = (id: string) => {
    if (input.items.length <= 1) return;
    set({ items: input.items.filter((it) => it.id !== id) });
  };

  const exportCsv = () => {
    const header = [
      'name',
      'category',
      'quantity',
      'unitPrice',
      'discountPercent',
      'fixedDiscount',
      'frequency',
      'periods',
      'purchased',
    ];
    const rows = input.items.map((it) =>
      [
        it.name,
        it.category,
        it.quantity,
        it.unitPrice,
        it.discountPercent,
        it.fixedDiscount,
        it.frequency,
        it.periods,
        it.purchased ? 'yes' : 'no',
      ]
        .map((v) => `"${String(v).replace(/"/g, '""')}"`)
        .join(','),
    );
    const blob = new Blob([[header.join(','), ...rows].join('\n')], {
      type: 'text/csv;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'back-to-school-shopping-list.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const renderItems = (category: ExpenseCategory) => {
    const rows = input.items.filter((it) => it.category === category);
    return (
      <div className="space-y-3">
        {rows.map((it) => (
          <div
            key={it.id}
            className="space-y-2 rounded-lg border border-border/80 bg-muted/10 p-3"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <label className={labelClass} htmlFor={`${it.id}-name`}>
                  Item name
                </label>
                <FieldShell>
                  <input
                    id={`${it.id}-name`}
                    className={inputClass}
                    value={it.name}
                    onChange={(e) =>
                      updateItem(it.id, { name: e.target.value })
                    }
                  />
                </FieldShell>
              </div>
              <button
                type="button"
                aria-label={`Remove ${it.name}`}
                disabled={input.items.length <= 1}
                onClick={() => removeItem(it.id)}
                className="mt-7 rounded-lg border border-border p-2 text-muted-foreground hover:bg-muted/30 disabled:opacity-40"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
            <div className="grid gap-2 sm:grid-cols-3">
              <div>
                <label className={labelClass} htmlFor={`${it.id}-qty`}>
                  Quantity
                </label>
                <FieldShell>
                  <input
                    id={`${it.id}-qty`}
                    className={inputClass}
                    inputMode="numeric"
                    value={it.quantity}
                    onChange={(e) =>
                      updateItem(it.id, { quantity: e.target.value })
                    }
                  />
                </FieldShell>
              </div>
              <div>
                <label className={labelClass} htmlFor={`${it.id}-price`}>
                  Unit price
                </label>
                <FieldShell>
                  <input
                    id={`${it.id}-price`}
                    className={inputClass}
                    inputMode="decimal"
                    value={it.unitPrice}
                    onChange={(e) =>
                      updateItem(it.id, { unitPrice: e.target.value })
                    }
                  />
                </FieldShell>
              </div>
              <div>
                <label className={labelClass} htmlFor={`${it.id}-disc`}>
                  Discount %
                  <InfoTooltip content="Percent off before any fixed discount. Combined net cannot go below zero." />
                </label>
                <FieldShell>
                  <input
                    id={`${it.id}-disc`}
                    className={inputClass}
                    inputMode="decimal"
                    value={it.discountPercent}
                    onChange={(e) =>
                      updateItem(it.id, { discountPercent: e.target.value })
                    }
                  />
                </FieldShell>
              </div>
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor={`${it.id}-fixed`}>
                  Fixed discount
                </label>
                <FieldShell>
                  <input
                    id={`${it.id}-fixed`}
                    className={inputClass}
                    inputMode="decimal"
                    value={it.fixedDiscount}
                    onChange={(e) =>
                      updateItem(it.id, { fixedDiscount: e.target.value })
                    }
                  />
                </FieldShell>
              </div>
              {category === 'miscellaneous' ? (
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className={labelClass} htmlFor={`${it.id}-freq`}>
                      Frequency
                    </label>
                    <select
                      id={`${it.id}-freq`}
                      className={selectClass}
                      value={it.frequency}
                      onChange={(e) =>
                        updateItem(it.id, {
                          frequency: e.target.value as CostFrequency,
                        })
                      }
                    >
                      <option value="one-time">One-time</option>
                      <option value="weekly">Weekly</option>
                      <option value="monthly">Monthly</option>
                    </select>
                  </div>
                  {it.frequency !== 'one-time' ? (
                    <div>
                      <label className={labelClass} htmlFor={`${it.id}-per`}>
                        {it.frequency === 'weekly' ? 'Weeks' : 'Months'}
                      </label>
                      <FieldShell>
                        <input
                          id={`${it.id}-per`}
                          className={inputClass}
                          inputMode="numeric"
                          value={it.periods}
                          onChange={(e) =>
                            updateItem(it.id, { periods: e.target.value })
                          }
                        />
                      </FieldShell>
                    </div>
                  ) : null}
                </div>
              ) : null}
            </div>
            {result ? (
              <p className="text-xs text-muted-foreground">
                Line total{' '}
                {formatMoney(
                  result.itemResults.find((r) => r.id === it.id)?.seasonCost ??
                    0,
                  input.currency,
                )}
              </p>
            ) : null}
          </div>
        ))}
        <Button
          type="button"
          variant="outline"
          className="h-10 w-full"
          onClick={() => addItem(category)}
        >
          <Plus className="mr-1.5 h-4 w-4" />
          Add {CATEGORY_LABELS[category]} item
        </Button>
      </div>
    );
  };

  return (
    <div className="space-y-3">
      <Section
        id="budget"
        title="Your Budget"
        open={input.openSections.budget}
        onToggle={() => toggle('budget')}
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="bts-budget">
              Planned spending
            </label>
            <FieldShell error={errors.plannedBudget}>
              <input
                id="bts-budget"
                className={inputClass}
                inputMode="decimal"
                value={input.plannedBudget}
                onChange={(e) => set({ plannedBudget: e.target.value })}
              />
            </FieldShell>
            {errors.plannedBudget ? (
              <p className="mt-1 text-xs text-rose-600">{errors.plannedBudget}</p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="bts-currency">
              Currency
              <InfoTooltip content={CURRENCY_DENOMINATION_NOTE} />
            </label>
            <CurrencySelect
              id="bts-currency"
              value={input.currency}
              onChange={(currency: SupportedCurrency) => set({ currency })}
              aria-label="Display currency"
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="bts-students">
              Number of students
            </label>
            <FieldShell error={errors.numberOfStudents}>
              <input
                id="bts-students"
                className={inputClass}
                inputMode="numeric"
                value={input.numberOfStudents}
                onChange={(e) => set({ numberOfStudents: e.target.value })}
              />
            </FieldShell>
            {errors.numberOfStudents ? (
              <p className="mt-1 text-xs text-rose-600">
                {errors.numberOfStudents}
              </p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="bts-savings">
              Current savings (optional)
            </label>
            <FieldShell error={errors.currentSavings}>
              <input
                id="bts-savings"
                className={inputClass}
                inputMode="decimal"
                value={input.currentSavings}
                onChange={(e) => set({ currentSavings: e.target.value })}
              />
            </FieldShell>
            {errors.currentSavings ? (
              <p className="mt-1 text-xs text-rose-600">{errors.currentSavings}</p>
            ) : null}
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass} htmlFor="bts-date">
              School start date (optional)
            </label>
            <FieldShell error={errors.schoolStartDate}>
              <input
                id="bts-date"
                type="date"
                className={inputClass}
                value={input.schoolStartDate}
                onChange={(e) => set({ schoolStartDate: e.target.value })}
              />
            </FieldShell>
            {errors.schoolStartDate ? (
              <p className="mt-1 text-xs text-rose-600">
                {errors.schoolStartDate}
              </p>
            ) : null}
          </div>
        </div>
      </Section>

      {CATEGORIES.map((cat) => (
        <Section
          key={cat}
          id={cat}
          title={CATEGORY_LABELS[cat]}
          open={input.openSections[cat]}
          total={
            result ? String(result.categoryTotals[cat]) : undefined
          }
          currency={input.currency}
          onToggle={() => toggle(cat)}
        >
          {renderItems(cat)}
        </Section>
      ))}

      <Section
        id="checklist"
        title="Shopping checklist"
        open={input.openSections.checklist}
        onToggle={() => toggle('checklist')}
      >
        <ul className="space-y-2">
          {input.items.map((it) => (
            <li
              key={it.id}
              className="flex items-center gap-2 rounded-lg border border-border px-3 py-2"
            >
              <input
                id={`chk-${it.id}`}
                type="checkbox"
                checked={it.purchased}
                onChange={(e) =>
                  updateItem(it.id, { purchased: e.target.checked })
                }
                className="accent-primary"
              />
              <label
                htmlFor={`chk-${it.id}`}
                className="flex-1 text-sm text-accent"
              >
                <span className="font-medium">{it.name}</span>
                <span className="ml-2 text-xs text-muted-foreground">
                  {CATEGORY_LABELS[it.category]}
                </span>
              </label>
            </li>
          ))}
        </ul>
        <Button
          type="button"
          variant="outline"
          className="mt-2 h-10 w-full"
          onClick={exportCsv}
        >
          Export shopping list (CSV)
        </Button>
      </Section>

      {errors.items ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.items}
        </p>
      ) : null}
      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
      <p className="text-xs text-muted-foreground">{CURRENCY_DENOMINATION_NOTE}</p>
    </div>
  );
}
