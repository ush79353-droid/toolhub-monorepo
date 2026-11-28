/**
 * Data Usage Calculator — activity-based internet consumption (GB default, decimal).
 * Rates are illustrative/editable estimates, not official platform figures.
 */

import type { SupportedCurrency } from '@/tools/shared/currency';

export type DataUnit =
  | 'B'
  | 'KB'
  | 'MB'
  | 'GB'
  | 'TB'
  | 'KiB'
  | 'MiB'
  | 'GiB'
  | 'TiB';

export type PricingModel = 'fixed' | 'pay-as-you-go';

export type VideoQuality =
  | '144p'
  | '240p'
  | '360p'
  | '480p'
  | '720p'
  | '1080p'
  | '1440p'
  | '4k'
  | 'custom';

export type MusicQuality =
  | 'low'
  | 'normal'
  | 'high'
  | 'very-high'
  | 'lossless'
  | 'custom';

export type GamingProfile =
  | 'casual'
  | 'competitive'
  | 'mmo'
  | 'cloud'
  | 'custom';

export type SocialProfile =
  | 'text'
  | 'mixed'
  | 'image'
  | 'video'
  | 'custom';

export type CallQuality =
  | 'audio'
  | 'low'
  | 'standard'
  | 'hd'
  | 'full-hd'
  | 'custom';

export const DATA_UNIT_LABELS: Record<DataUnit, string> = {
  B: 'B',
  KB: 'KB',
  MB: 'MB',
  GB: 'GB',
  TB: 'TB',
  KiB: 'KiB',
  MiB: 'MiB',
  GiB: 'GiB',
  TiB: 'TiB',
};

export const VIDEO_QUALITY_GB_H: Record<
  Exclude<VideoQuality, 'custom'>,
  number
> = {
  '144p': 0.1,
  '240p': 0.2,
  '360p': 0.3,
  '480p': 0.7,
  '720p': 1.5,
  '1080p': 3,
  '1440p': 5,
  '4k': 7,
};

export const VIDEO_QUALITY_LABELS: Record<VideoQuality, string> = {
  '144p': '144p',
  '240p': '240p',
  '360p': '360p',
  '480p': '480p / SD',
  '720p': '720p / HD',
  '1080p': '1080p / Full HD',
  '1440p': '1440p / QHD',
  '4k': '4K / UHD',
  custom: 'Custom rate',
};

export const MUSIC_QUALITY_GB_H: Record<
  Exclude<MusicQuality, 'custom'>,
  number
> = {
  low: 0.03,
  normal: 0.05,
  high: 0.07,
  'very-high': 0.1,
  lossless: 0.15,
};

export const MUSIC_QUALITY_LABELS: Record<MusicQuality, string> = {
  low: 'Low',
  normal: 'Normal',
  high: 'High',
  'very-high': 'Very High',
  lossless: 'Lossless',
  custom: 'Custom rate',
};

export const GAMING_GB_H: Record<Exclude<GamingProfile, 'custom'>, number> = {
  casual: 0.05,
  competitive: 0.15,
  mmo: 0.2,
  cloud: 7,
};

export const GAMING_LABELS: Record<GamingProfile, string> = {
  casual: 'Casual multiplayer',
  competitive: 'Competitive multiplayer',
  mmo: 'MMO',
  cloud: 'Cloud gaming',
  custom: 'Custom rate',
};

export const SOCIAL_GB_H: Record<Exclude<SocialProfile, 'custom'>, number> = {
  text: 0.05,
  mixed: 0.3,
  image: 0.5,
  video: 1.2,
};

export const SOCIAL_LABELS: Record<SocialProfile, string> = {
  text: 'Text-heavy',
  mixed: 'Mixed content',
  image: 'Image-heavy',
  video: 'Video-heavy',
  custom: 'Custom rate',
};

export const CALL_GB_H: Record<Exclude<CallQuality, 'custom'>, number> = {
  audio: 0.04,
  low: 0.3,
  standard: 0.7,
  hd: 1.5,
  'full-hd': 2.5,
};

export const CALL_LABELS: Record<CallQuality, string> = {
  audio: 'Audio only',
  low: 'Low quality',
  standard: 'Standard quality',
  hd: 'HD',
  'full-hd': 'Full HD',
  custom: 'Custom rate',
};

export const DEFAULT_DAYS = 30;

export interface DataUsageInput {
  daysInMonth: string;
  // Video
  videoEnabled: boolean;
  videoQuality: VideoQuality;
  videoCustomGbH: string;
  videoHours: string;
  videoDays: string;
  // Music
  musicEnabled: boolean;
  musicQuality: MusicQuality;
  musicCustomGbH: string;
  musicHours: string;
  musicDays: string;
  // Gaming
  gamingEnabled: boolean;
  gamingProfile: GamingProfile;
  gamingCustomGbH: string;
  gamingHours: string;
  gamingDays: string;
  gamingUpdatesGb: string;
  // Social
  socialEnabled: boolean;
  socialProfile: SocialProfile;
  socialCustomGbH: string;
  socialHours: string;
  socialDays: string;
  // Calls
  callsEnabled: boolean;
  callQuality: CallQuality;
  callCustomGbH: string;
  callHours: string;
  callDays: string;
  // Email
  emailEnabled: boolean;
  emailsPerDay: string;
  emailSizeKb: string;
  attachmentPct: string;
  attachmentSizeMb: string;
  emailDays: string;
  // Smart home
  smartEnabled: boolean;
  smartDevices: string;
  smartGbH: string;
  smartHours: string;
  smartDays: string;
  // Browsing
  browseEnabled: boolean;
  browseGbH: string;
  browseHours: string;
  browseDays: string;
  // Downloads
  downloadEnabled: boolean;
  downloadCount: string;
  downloadSize: string;
  downloadUnit: DataUnit;
  // Cloud
  cloudEnabled: boolean;
  cloudUploadGb: string;
  cloudDownloadGb: string;
  cloudBackupGb: string;
  // Extra devices (optional household adds)
  showDevices: boolean;
  deviceExtraGb: string;
  // Plan
  showPlan: boolean;
  pricingModel: PricingModel;
  unlimited: boolean;
  planAllowanceGb: string;
  baseMonthlyCost: string;
  overagePerGb: string;
  paygPerGb: string;
  currency: SupportedCurrency;
}

export interface ActivityBreakdownItem {
  id: string;
  label: string;
  monthlyGB: number;
  percent: number;
}

export interface DataUsageResult {
  daysInMonth: number;
  videoGB: number;
  musicGB: number;
  gamingGB: number;
  socialGB: number;
  callsGB: number;
  emailGB: number;
  smartGB: number;
  browseGB: number;
  downloadGB: number;
  cloudGB: number;
  devicesGB: number;
  monthlyGB: number;
  dailyAverageGB: number;
  weeklyAverageGB: number;
  annualEstimateGB: number;
  breakdown: ActivityBreakdownItem[];
  planUtilizationPercentage: number | null;
  remainingAllowanceGB: number | null;
  overageGB: number;
  estimatedMonthlyCost: number | null;
  currency: SupportedCurrency;
  pricingModel: PricingModel;
  unlimited: boolean;
  explanation: string;
  warnings: string[];
  formulaSteps: string[];
}

export type DataUsageFieldErrors = {
  daysInMonth?: string;
  videoHours?: string;
  videoDays?: string;
  videoCustomGbH?: string;
  musicHours?: string;
  musicDays?: string;
  musicCustomGbH?: string;
  gamingHours?: string;
  gamingDays?: string;
  gamingCustomGbH?: string;
  gamingUpdatesGb?: string;
  socialHours?: string;
  socialDays?: string;
  socialCustomGbH?: string;
  callHours?: string;
  callDays?: string;
  callCustomGbH?: string;
  emailsPerDay?: string;
  emailSizeKb?: string;
  attachmentPct?: string;
  attachmentSizeMb?: string;
  emailDays?: string;
  smartDevices?: string;
  smartGbH?: string;
  smartHours?: string;
  smartDays?: string;
  browseGbH?: string;
  browseHours?: string;
  browseDays?: string;
  downloadCount?: string;
  downloadSize?: string;
  cloudUploadGb?: string;
  cloudDownloadGb?: string;
  cloudBackupGb?: string;
  deviceExtraGb?: string;
  planAllowanceGb?: string;
  baseMonthlyCost?: string;
  overagePerGb?: string;
  paygPerGb?: string;
  form?: string;
};

export function createEmptyInput(): DataUsageInput {
  return {
    daysInMonth: String(DEFAULT_DAYS),
    videoEnabled: true,
    videoQuality: '1080p',
    videoCustomGbH: '',
    videoHours: '2',
    videoDays: String(DEFAULT_DAYS),
    musicEnabled: true,
    musicQuality: 'high',
    musicCustomGbH: '',
    musicHours: '3',
    musicDays: String(DEFAULT_DAYS),
    gamingEnabled: true,
    gamingProfile: 'competitive',
    gamingCustomGbH: '',
    gamingHours: '4',
    gamingDays: String(DEFAULT_DAYS),
    gamingUpdatesGb: '0',
    socialEnabled: false,
    socialProfile: 'mixed',
    socialCustomGbH: '',
    socialHours: '1',
    socialDays: String(DEFAULT_DAYS),
    callsEnabled: false,
    callQuality: 'hd',
    callCustomGbH: '',
    callHours: '1',
    callDays: String(DEFAULT_DAYS),
    emailEnabled: false,
    emailsPerDay: '20',
    emailSizeKb: '100',
    attachmentPct: '10',
    attachmentSizeMb: '2',
    emailDays: String(DEFAULT_DAYS),
    smartEnabled: false,
    smartDevices: '2',
    smartGbH: '0.05',
    smartHours: '24',
    smartDays: String(DEFAULT_DAYS),
    browseEnabled: false,
    browseGbH: '0.2',
    browseHours: '2',
    browseDays: String(DEFAULT_DAYS),
    downloadEnabled: true,
    downloadCount: '5',
    downloadSize: '4',
    downloadUnit: 'GB',
    cloudEnabled: false,
    cloudUploadGb: '0',
    cloudDownloadGb: '0',
    cloudBackupGb: '0',
    showDevices: false,
    deviceExtraGb: '0',
    showPlan: false,
    pricingModel: 'fixed',
    unlimited: false,
    planAllowanceGb: '250',
    baseMonthlyCost: '50',
    overagePerGb: '2',
    paygPerGb: '0.5',
    currency: 'USD',
  };
}

export function createBlankInput(): DataUsageInput {
  const b = createEmptyInput();
  return {
    ...b,
    videoEnabled: false,
    musicEnabled: false,
    gamingEnabled: false,
    downloadEnabled: false,
    videoHours: '',
    videoDays: '',
    musicHours: '',
    musicDays: '',
    gamingHours: '',
    gamingDays: '',
    gamingUpdatesGb: '',
    downloadCount: '',
    downloadSize: '',
    daysInMonth: '',
    planAllowanceGb: '',
    baseMonthlyCost: '',
    overagePerGb: '',
    paygPerGb: '',
    showPlan: false,
  };
}
