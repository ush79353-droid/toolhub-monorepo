import {
  CALL_GB_H,
  GAMING_GB_H,
  MUSIC_QUALITY_GB_H,
  SOCIAL_GB_H,
  VIDEO_QUALITY_GB_H,
  type DataUsageFieldErrors,
  type DataUsageInput,
  type DataUsageResult,
} from './types';
import {
  calculateBrowsingUsage,
  calculateCloudUsage,
  calculateDataUsageResults,
  calculateDeviceUsage,
  calculateDownloadUsage,
  calculateEmailUsage,
  calculateGamingUsage,
  calculateMusicUsage,
  calculateSmartHomeUsage,
  calculateSocialMediaUsage,
  calculateVideoCallUsage,
  calculateVideoUsage,
} from './calculation';

export interface DataUsageValidation {
  isValid: boolean;
  errors: DataUsageFieldErrors;
  result: DataUsageResult | null;
}

function parseNumber(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  if (/infinity|nan/i.test(cleaned)) {
    return { value: null, blank: false, invalid: true };
  }
  const value = Number(cleaned);
  if (!Number.isFinite(value)) {
    return { value: null, blank: false, invalid: true };
  }
  return { value, blank: false, invalid: false };
}

function requireNonNeg(
  raw: string,
  key: keyof DataUsageFieldErrors,
  label: string,
  errors: DataUsageFieldErrors,
  opts?: { allowBlankZero?: boolean; max?: number; required?: boolean },
): number | null {
  const p = parseNumber(raw);
  if (p.blank) {
    if (opts?.required) {
      errors[key] = `Enter ${label}.`;
      return null;
    }
    return opts?.allowBlankZero ? 0 : null;
  }
  if (p.invalid || p.value === null) {
    errors[key] = `Enter a valid ${label}.`;
    return null;
  }
  if (p.value < 0) {
    errors[key] = `${label} cannot be negative.`;
    return null;
  }
  if (opts?.max != null && p.value > opts.max) {
    errors[key] = `${label} cannot exceed ${opts.max}.`;
    return null;
  }
  return p.value;
}

export function validateDataUsageInputs(
  input: DataUsageInput,
): DataUsageValidation {
  const errors: DataUsageFieldErrors = {};

  const daysInMonth = requireNonNeg(
    input.daysInMonth,
    'daysInMonth',
    'days in month',
    errors,
    { required: true, max: 31 },
  );
  if (daysInMonth != null && !(daysInMonth > 0)) {
    errors.daysInMonth = 'Days in month must be positive.';
  }

  const hourDay = (
    enabled: boolean,
    hoursRaw: string,
    daysRaw: string,
    hoursKey: keyof DataUsageFieldErrors,
    daysKey: keyof DataUsageFieldErrors,
  ): { hours: number; days: number } | null => {
    if (!enabled) return { hours: 0, days: 0 };
    const hours = requireNonNeg(hoursRaw, hoursKey, 'hours/day', errors, {
      required: true,
      max: 24,
    });
    const days = requireNonNeg(daysRaw, daysKey, 'days/month', errors, {
      required: true,
      max: 31,
    });
    if (hours == null || days == null) return null;
    return { hours, days };
  };

  let videoGB = 0;
  if (input.videoEnabled) {
    const hd = hourDay(
      true,
      input.videoHours,
      input.videoDays,
      'videoHours',
      'videoDays',
    );
    const rate =
      input.videoQuality === 'custom'
        ? requireNonNeg(
            input.videoCustomGbH,
            'videoCustomGbH',
            'custom GB/hour',
            errors,
            { required: true },
          )
        : VIDEO_QUALITY_GB_H[input.videoQuality];
    if (hd && rate != null) {
      videoGB = calculateVideoUsage(rate, hd.hours, hd.days);
    }
  }

  let musicGB = 0;
  if (input.musicEnabled) {
    const hd = hourDay(
      true,
      input.musicHours,
      input.musicDays,
      'musicHours',
      'musicDays',
    );
    const rate =
      input.musicQuality === 'custom'
        ? requireNonNeg(
            input.musicCustomGbH,
            'musicCustomGbH',
            'custom GB/hour',
            errors,
            { required: true },
          )
        : MUSIC_QUALITY_GB_H[input.musicQuality];
    if (hd && rate != null) {
      musicGB = calculateMusicUsage(rate, hd.hours, hd.days);
    }
  }

  let gamingGB = 0;
  if (input.gamingEnabled) {
    const hd = hourDay(
      true,
      input.gamingHours,
      input.gamingDays,
      'gamingHours',
      'gamingDays',
    );
    const rate =
      input.gamingProfile === 'custom'
        ? requireNonNeg(
            input.gamingCustomGbH,
            'gamingCustomGbH',
            'custom GB/hour',
            errors,
            { required: true },
          )
        : GAMING_GB_H[input.gamingProfile];
    const updates = requireNonNeg(
      input.gamingUpdatesGb,
      'gamingUpdatesGb',
      'game updates GB',
      errors,
      { allowBlankZero: true },
    );
    if (hd && rate != null && updates != null) {
      gamingGB = calculateGamingUsage(rate, hd.hours, hd.days, updates);
    }
  }

  let socialGB = 0;
  if (input.socialEnabled) {
    const hd = hourDay(
      true,
      input.socialHours,
      input.socialDays,
      'socialHours',
      'socialDays',
    );
    const rate =
      input.socialProfile === 'custom'
        ? requireNonNeg(
            input.socialCustomGbH,
            'socialCustomGbH',
            'custom GB/hour',
            errors,
            { required: true },
          )
        : SOCIAL_GB_H[input.socialProfile];
    if (hd && rate != null) {
      socialGB = calculateSocialMediaUsage(rate, hd.hours, hd.days);
    }
  }

  let callsGB = 0;
  if (input.callsEnabled) {
    const hd = hourDay(
      true,
      input.callHours,
      input.callDays,
      'callHours',
      'callDays',
    );
    const rate =
      input.callQuality === 'custom'
        ? requireNonNeg(
            input.callCustomGbH,
            'callCustomGbH',
            'custom GB/hour',
            errors,
            { required: true },
          )
        : CALL_GB_H[input.callQuality];
    if (hd && rate != null) {
      callsGB = calculateVideoCallUsage(rate, hd.hours, hd.days);
    }
  }

  let emailGB = 0;
  if (input.emailEnabled) {
    const n = requireNonNeg(
      input.emailsPerDay,
      'emailsPerDay',
      'emails/day',
      errors,
      { required: true },
    );
    const size = requireNonNeg(
      input.emailSizeKb,
      'emailSizeKb',
      'email size KB',
      errors,
      { required: true },
    );
    const pct = requireNonNeg(
      input.attachmentPct,
      'attachmentPct',
      'attachment %',
      errors,
      { required: true, max: 100 },
    );
    const att = requireNonNeg(
      input.attachmentSizeMb,
      'attachmentSizeMb',
      'attachment MB',
      errors,
      { required: true },
    );
    const d = requireNonNeg(input.emailDays, 'emailDays', 'email days', errors, {
      required: true,
      max: 31,
    });
    if (n != null && size != null && pct != null && att != null && d != null) {
      emailGB = calculateEmailUsage(n, size, pct, att, d);
    }
  }

  let smartGB = 0;
  if (input.smartEnabled) {
    const devices = requireNonNeg(
      input.smartDevices,
      'smartDevices',
      'devices',
      errors,
      { required: true },
    );
    const rate = requireNonNeg(
      input.smartGbH,
      'smartGbH',
      'GB/hour/device',
      errors,
      { required: true },
    );
    const hd = hourDay(
      true,
      input.smartHours,
      input.smartDays,
      'smartHours',
      'smartDays',
    );
    if (devices != null && rate != null && hd) {
      smartGB = calculateSmartHomeUsage(devices, rate, hd.hours, hd.days);
    }
  }

  let browseGB = 0;
  if (input.browseEnabled) {
    const rate = requireNonNeg(
      input.browseGbH,
      'browseGbH',
      'browse GB/hour',
      errors,
      { required: true },
    );
    const hd = hourDay(
      true,
      input.browseHours,
      input.browseDays,
      'browseHours',
      'browseDays',
    );
    if (rate != null && hd) {
      browseGB = calculateBrowsingUsage(rate, hd.hours, hd.days);
    }
  }

  let downloadGB = 0;
  if (input.downloadEnabled) {
    const count = requireNonNeg(
      input.downloadCount,
      'downloadCount',
      'download count',
      errors,
      { required: true },
    );
    const size = requireNonNeg(
      input.downloadSize,
      'downloadSize',
      'download size',
      errors,
      { required: true },
    );
    if (count != null && size != null) {
      downloadGB = calculateDownloadUsage(count, size, input.downloadUnit);
    }
  }

  let cloudGB = 0;
  if (input.cloudEnabled) {
    const up = requireNonNeg(
      input.cloudUploadGb,
      'cloudUploadGb',
      'upload GB',
      errors,
      { allowBlankZero: true },
    );
    const down = requireNonNeg(
      input.cloudDownloadGb,
      'cloudDownloadGb',
      'download GB',
      errors,
      { allowBlankZero: true },
    );
    const backup = requireNonNeg(
      input.cloudBackupGb,
      'cloudBackupGb',
      'backup GB',
      errors,
      { allowBlankZero: true },
    );
    if (up != null && down != null && backup != null) {
      cloudGB = calculateCloudUsage(up, down, backup);
    }
  }

  let devicesGB = 0;
  if (input.showDevices) {
    const extra = requireNonNeg(
      input.deviceExtraGb,
      'deviceExtraGb',
      'extra device GB',
      errors,
      { allowBlankZero: true },
    );
    if (extra != null) devicesGB = calculateDeviceUsage(extra);
  }

  let plan: {
    pricingModel: DataUsageInput['pricingModel'];
    unlimited: boolean;
    planAllowanceGb: number | null;
    baseMonthlyCost: number;
    overagePerGb: number;
    paygPerGb: number;
    currency: DataUsageInput['currency'];
  } | null = null;

  if (input.showPlan) {
    if (input.pricingModel === 'pay-as-you-go') {
      const payg = requireNonNeg(
        input.paygPerGb,
        'paygPerGb',
        'price per GB',
        errors,
        { required: true },
      );
      if (payg != null) {
        plan = {
          pricingModel: 'pay-as-you-go',
          unlimited: false,
          planAllowanceGb: null,
          baseMonthlyCost: 0,
          overagePerGb: 0,
          paygPerGb: payg,
          currency: input.currency,
        };
      }
    } else {
      const base = requireNonNeg(
        input.baseMonthlyCost,
        'baseMonthlyCost',
        'base monthly cost',
        errors,
        { required: true },
      );
      let allowance: number | null = null;
      let overage = 0;
      if (!input.unlimited) {
        allowance = requireNonNeg(
          input.planAllowanceGb,
          'planAllowanceGb',
          'plan allowance GB',
          errors,
          { required: true },
        );
        if (allowance != null && !(allowance > 0)) {
          errors.planAllowanceGb = 'Plan allowance must be positive.';
          allowance = null;
        }
        overage =
          requireNonNeg(
            input.overagePerGb,
            'overagePerGb',
            'overage $/GB',
            errors,
            { allowBlankZero: true },
          ) ?? 0;
      }
      if (base != null && (input.unlimited || allowance != null)) {
        plan = {
          pricingModel: 'fixed',
          unlimited: input.unlimited,
          planAllowanceGb: input.unlimited ? null : allowance,
          baseMonthlyCost: base,
          overagePerGb: overage,
          paygPerGb: 0,
          currency: input.currency,
        };
      }
    }
  }

  const anyActivity =
    input.videoEnabled ||
    input.musicEnabled ||
    input.gamingEnabled ||
    input.socialEnabled ||
    input.callsEnabled ||
    input.emailEnabled ||
    input.smartEnabled ||
    input.browseEnabled ||
    input.downloadEnabled ||
    input.cloudEnabled ||
    input.showDevices;

  if (!anyActivity) {
    errors.form = 'Enable at least one activity to estimate usage.';
  }

  if (Object.keys(errors).length > 0 || daysInMonth == null || !(daysInMonth > 0)) {
    return { isValid: false, errors, result: null };
  }

  const result = calculateDataUsageResults({
    daysInMonth,
    videoGB,
    musicGB,
    gamingGB,
    socialGB,
    callsGB,
    emailGB,
    smartGB,
    browseGB,
    downloadGB,
    cloudGB,
    devicesGB,
    plan,
  });

  if (!result) {
    errors.form = 'Unable to calculate data usage from these inputs.';
    return { isValid: false, errors, result: null };
  }

  return { isValid: true, errors: {}, result };
}
