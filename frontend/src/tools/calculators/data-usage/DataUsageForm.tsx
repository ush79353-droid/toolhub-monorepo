'use client';

import type { ReactNode } from 'react';
import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import {
  CURRENCY_DENOMINATION_NOTE,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import {
  CALL_LABELS,
  DATA_UNIT_LABELS,
  GAMING_LABELS,
  MUSIC_QUALITY_LABELS,
  SOCIAL_LABELS,
  VIDEO_QUALITY_LABELS,
  type CallQuality,
  type DataUnit,
  type DataUsageFieldErrors,
  type DataUsageInput,
  type DataUsageResult,
  type GamingProfile,
  type MusicQuality,
  type PricingModel,
  type SocialProfile,
  type VideoQuality,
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
  title,
  enabled,
  onToggle,
  children,
}: {
  title: string;
  enabled: boolean;
  onToggle: (v: boolean) => void;
  children: ReactNode;
}) {
  return (
    <div className="rounded-xl border border-border bg-muted/10 p-3">
      <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-accent">
        <input
          type="checkbox"
          checked={enabled}
          onChange={(e) => onToggle(e.target.checked)}
          className="accent-primary"
        />
        {title}
      </label>
      {enabled ? <div className="mt-3 space-y-3">{children}</div> : null}
    </div>
  );
}

interface DataUsageFormProps {
  input: DataUsageInput;
  errors: DataUsageFieldErrors;
  result: DataUsageResult | null;
  onChange: (next: DataUsageInput) => void;
}

export function DataUsageForm({
  input,
  errors,
  result: _result,
  onChange,
}: DataUsageFormProps) {
  void _result;
  const set = (patch: Partial<DataUsageInput>) =>
    onChange({ ...input, ...patch });

  const num = (
    id: string,
    label: string,
    key: keyof DataUsageInput,
    error?: string,
  ) => (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <FieldShell error={error}>
        <input
          id={id}
          className={inputClass}
          inputMode="decimal"
          value={String(input[key] ?? '')}
          onChange={(e) =>
            set({ [key]: e.target.value } as Partial<DataUsageInput>)
          }
        />
      </FieldShell>
      {error ? <p className="mt-1 text-xs text-rose-600">{error}</p> : null}
    </div>
  );

  return (
    <div className="space-y-4">
      <div>
        <label className={labelClass} htmlFor="du-days">
          Days in reporting month
          <InfoTooltip content="Daily/weekly/yearly averages divide the monthly total by this day count, then scale." />
        </label>
        <FieldShell error={errors.daysInMonth}>
          <input
            id="du-days"
            className={inputClass}
            inputMode="decimal"
            value={input.daysInMonth}
            onChange={(e) => set({ daysInMonth: e.target.value })}
          />
        </FieldShell>
        {errors.daysInMonth ? (
          <p className="mt-1 text-xs text-rose-600">{errors.daysInMonth}</p>
        ) : null}
      </div>

      <Section
        title="Movies & video streaming"
        enabled={input.videoEnabled}
        onToggle={(v) => set({ videoEnabled: v })}
      >
        <p className="text-xs text-muted-foreground">
          Illustrative rates—not official Netflix/YouTube figures.
        </p>
        <select
          className={selectClass}
          value={input.videoQuality}
          onChange={(e) =>
            set({ videoQuality: e.target.value as VideoQuality })
          }
          aria-label="Video quality"
        >
          {(Object.keys(VIDEO_QUALITY_LABELS) as VideoQuality[]).map((q) => (
            <option key={q} value={q}>
              {VIDEO_QUALITY_LABELS[q]}
            </option>
          ))}
        </select>
        {input.videoQuality === 'custom'
          ? num('du-vq', 'Custom GB/hour', 'videoCustomGbH', errors.videoCustomGbH)
          : null}
        <div className="grid gap-3 sm:grid-cols-2">
          {num('du-vh', 'Hours/day', 'videoHours', errors.videoHours)}
          {num('du-vd', 'Days/month', 'videoDays', errors.videoDays)}
        </div>
      </Section>

      <Section
        title="Music streaming"
        enabled={input.musicEnabled}
        onToggle={(v) => set({ musicEnabled: v })}
      >
        <select
          className={selectClass}
          value={input.musicQuality}
          onChange={(e) =>
            set({ musicQuality: e.target.value as MusicQuality })
          }
          aria-label="Music quality"
        >
          {(Object.keys(MUSIC_QUALITY_LABELS) as MusicQuality[]).map((q) => (
            <option key={q} value={q}>
              {MUSIC_QUALITY_LABELS[q]}
            </option>
          ))}
        </select>
        {input.musicQuality === 'custom'
          ? num('du-mq', 'Custom GB/hour', 'musicCustomGbH', errors.musicCustomGbH)
          : null}
        <div className="grid gap-3 sm:grid-cols-2">
          {num('du-mh', 'Hours/day', 'musicHours', errors.musicHours)}
          {num('du-md', 'Days/month', 'musicDays', errors.musicDays)}
        </div>
      </Section>

      <Section
        title="Online gaming"
        enabled={input.gamingEnabled}
        onToggle={(v) => set({ gamingEnabled: v })}
      >
        <select
          className={selectClass}
          value={input.gamingProfile}
          onChange={(e) =>
            set({ gamingProfile: e.target.value as GamingProfile })
          }
          aria-label="Gaming profile"
        >
          {(Object.keys(GAMING_LABELS) as GamingProfile[]).map((q) => (
            <option key={q} value={q}>
              {GAMING_LABELS[q]}
            </option>
          ))}
        </select>
        {input.gamingProfile === 'custom'
          ? num(
              'du-gq',
              'Custom GB/hour',
              'gamingCustomGbH',
              errors.gamingCustomGbH,
            )
          : null}
        <div className="grid gap-3 sm:grid-cols-2">
          {num('du-gh', 'Hours/day', 'gamingHours', errors.gamingHours)}
          {num('du-gd', 'Days/month', 'gamingDays', errors.gamingDays)}
        </div>
        {num(
          'du-gu',
          'Game updates (GB/month)',
          'gamingUpdatesGb',
          errors.gamingUpdatesGb,
        )}
      </Section>

      <Section
        title="Social media"
        enabled={input.socialEnabled}
        onToggle={(v) => set({ socialEnabled: v })}
      >
        <select
          className={selectClass}
          value={input.socialProfile}
          onChange={(e) =>
            set({ socialProfile: e.target.value as SocialProfile })
          }
          aria-label="Social profile"
        >
          {(Object.keys(SOCIAL_LABELS) as SocialProfile[]).map((q) => (
            <option key={q} value={q}>
              {SOCIAL_LABELS[q]}
            </option>
          ))}
        </select>
        {input.socialProfile === 'custom'
          ? num(
              'du-sq',
              'Custom GB/hour',
              'socialCustomGbH',
              errors.socialCustomGbH,
            )
          : null}
        <div className="grid gap-3 sm:grid-cols-2">
          {num('du-sh', 'Hours/day', 'socialHours', errors.socialHours)}
          {num('du-sd', 'Days/month', 'socialDays', errors.socialDays)}
        </div>
      </Section>

      <Section
        title="Video calling"
        enabled={input.callsEnabled}
        onToggle={(v) => set({ callsEnabled: v })}
      >
        <select
          className={selectClass}
          value={input.callQuality}
          onChange={(e) => set({ callQuality: e.target.value as CallQuality })}
          aria-label="Call quality"
        >
          {(Object.keys(CALL_LABELS) as CallQuality[]).map((q) => (
            <option key={q} value={q}>
              {CALL_LABELS[q]}
            </option>
          ))}
        </select>
        {input.callQuality === 'custom'
          ? num('du-cq', 'Custom GB/hour', 'callCustomGbH', errors.callCustomGbH)
          : null}
        <div className="grid gap-3 sm:grid-cols-2">
          {num('du-ch', 'Hours/day', 'callHours', errors.callHours)}
          {num('du-cd', 'Days/month', 'callDays', errors.callDays)}
        </div>
      </Section>

      <Section
        title="Email"
        enabled={input.emailEnabled}
        onToggle={(v) => set({ emailEnabled: v })}
      >
        <div className="grid gap-3 sm:grid-cols-2">
          {num('du-en', 'Emails/day', 'emailsPerDay', errors.emailsPerDay)}
          {num('du-es', 'Avg email KB', 'emailSizeKb', errors.emailSizeKb)}
          {num('du-ep', 'With attachments %', 'attachmentPct', errors.attachmentPct)}
          {num(
            'du-ea',
            'Avg attachment MB',
            'attachmentSizeMb',
            errors.attachmentSizeMb,
          )}
          {num('du-ed', 'Days/month', 'emailDays', errors.emailDays)}
        </div>
      </Section>

      <Section
        title="Smart home / IoT"
        enabled={input.smartEnabled}
        onToggle={(v) => set({ smartEnabled: v })}
      >
        <div className="grid gap-3 sm:grid-cols-2">
          {num('du-snd', 'Devices', 'smartDevices', errors.smartDevices)}
          {num('du-sng', 'GB/hour/device', 'smartGbH', errors.smartGbH)}
          {num('du-snh', 'Hours/day', 'smartHours', errors.smartHours)}
          {num('du-sndy', 'Days/month', 'smartDays', errors.smartDays)}
        </div>
      </Section>

      <Section
        title="Web browsing"
        enabled={input.browseEnabled}
        onToggle={(v) => set({ browseEnabled: v })}
      >
        <div className="grid gap-3 sm:grid-cols-2">
          {num('du-bg', 'GB/hour', 'browseGbH', errors.browseGbH)}
          {num('du-bh', 'Hours/day', 'browseHours', errors.browseHours)}
          {num('du-bd', 'Days/month', 'browseDays', errors.browseDays)}
        </div>
      </Section>

      <Section
        title="Downloads"
        enabled={input.downloadEnabled}
        onToggle={(v) => set({ downloadEnabled: v })}
      >
        <div className="grid gap-3 sm:grid-cols-3">
          {num('du-dc', 'Count', 'downloadCount', errors.downloadCount)}
          {num('du-ds', 'Size each', 'downloadSize', errors.downloadSize)}
          <div>
            <label className={labelClass} htmlFor="du-du">
              Unit
            </label>
            <select
              id="du-du"
              className={selectClass}
              value={input.downloadUnit}
              onChange={(e) =>
                set({ downloadUnit: e.target.value as DataUnit })
              }
            >
              {(Object.keys(DATA_UNIT_LABELS) as DataUnit[]).map((u) => (
                <option key={u} value={u}>
                  {DATA_UNIT_LABELS[u]}
                </option>
              ))}
            </select>
          </div>
        </div>
      </Section>

      <Section
        title="Cloud sync & backup"
        enabled={input.cloudEnabled}
        onToggle={(v) => set({ cloudEnabled: v })}
      >
        <div className="grid gap-3 sm:grid-cols-3">
          {num('du-cu', 'Upload GB', 'cloudUploadGb', errors.cloudUploadGb)}
          {num('du-cdl', 'Download GB', 'cloudDownloadGb', errors.cloudDownloadGb)}
          {num('du-cb', 'Backup GB', 'cloudBackupGb', errors.cloudBackupGb)}
        </div>
      </Section>

      <Section
        title="Extra household devices (GB/month)"
        enabled={input.showDevices}
        onToggle={(v) => set({ showDevices: v })}
      >
        {num(
          'du-dev',
          'Additional monthly GB',
          'deviceExtraGb',
          errors.deviceExtraGb,
        )}
      </Section>

      <div>
        <button
          type="button"
          className="text-xs font-medium text-primary underline"
          onClick={() => set({ showPlan: !input.showPlan })}
        >
          {input.showPlan ? 'Hide' : 'Show'} internet plan & cost
        </button>
      </div>

      {input.showPlan ? (
        <div className="space-y-3 rounded-xl border border-border bg-muted/10 p-3">
          <CurrencySelect
            value={input.currency}
            onChange={(c: SupportedCurrency) => set({ currency: c })}
          />
          <p className="text-xs text-muted-foreground">
            {CURRENCY_DENOMINATION_NOTE}
          </p>
          <fieldset>
            <legend className={labelClass}>Pricing model</legend>
            <div className="flex flex-col gap-1.5">
              {(
                [
                  ['fixed', 'Fixed subscription (+ optional overage)'],
                  ['pay-as-you-go', 'Pay-as-you-go (per GB)'],
                ] as const
              ).map(([m, label]) => (
                <label
                  key={m}
                  className="inline-flex cursor-pointer items-center gap-2 text-sm text-accent"
                >
                  <input
                    type="radio"
                    name="du-pricing"
                    checked={input.pricingModel === m}
                    onChange={() => set({ pricingModel: m as PricingModel })}
                    className="accent-primary"
                  />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>
          {input.pricingModel === 'pay-as-you-go'
            ? num('du-payg', 'Price per GB', 'paygPerGb', errors.paygPerGb)
            : (
              <>
                {num(
                  'du-base',
                  'Base monthly cost',
                  'baseMonthlyCost',
                  errors.baseMonthlyCost,
                )}
                <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-accent">
                  <input
                    type="checkbox"
                    checked={input.unlimited}
                    onChange={(e) => set({ unlimited: e.target.checked })}
                    className="accent-primary"
                  />
                  Unlimited plan (no overage)
                </label>
                {!input.unlimited ? (
                  <div className="grid gap-3 sm:grid-cols-2">
                    {num(
                      'du-allow',
                      'Monthly allowance GB',
                      'planAllowanceGb',
                      errors.planAllowanceGb,
                    )}
                    {num(
                      'du-ov',
                      'Overage per GB',
                      'overagePerGb',
                      errors.overagePerGb,
                    )}
                  </div>
                ) : null}
              </>
            )}
        </div>
      ) : null}

      {errors.form ? (
        <p className="text-sm text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
