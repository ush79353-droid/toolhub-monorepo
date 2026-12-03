/**
 * Audiobook Speed Calculator — listening time at playback speed + time saved.
 * T = L/S; Saved = L − T; P = (1 − 1/S)×100.
 */

export const MODEL_NOTE =
  'Total listening time T = L/S where L is original length in hours and S is playback speed (×). Time saved = L − T. Percentage saved = (1 − 1/S)×100. Speeds below 1× yield negative “saved” (extra listening time). Durations format to whole minutes via nearest-minute rounding of absolute decimal hours.';

export const DISCLAIMER =
  'Educational estimate only—assumes uninterrupted playback and does not account for pauses, chapters, or device quirks.';

export interface AudiobookSpeedInput {
  audiobookLength: string;
  playbackSpeed: string;
}

export interface AudiobookSpeedResult {
  originalDurationHours: number;
  listeningDurationHours: number;
  timeSavedHours: number;
  timeSavedPercentage: number;
  formattedOriginalDuration: string;
  formattedListeningDuration: string;
  formattedTimeSaved: string;
  formattedPercentage: string;
  primaryLabel: string;
  secondaryLines: string[];
  isExtraTime: boolean;
  modelNote: string;
  disclaimer: string;
}

export type AudiobookSpeedFieldErrors = {
  form?: string;
  audiobookLength?: string;
  playbackSpeed?: string;
};

/** Fixture A: 10 h @ 1.5× → 6h40m listen, 3h20m saved, 33.33% */
export function createEmptyInput(): AudiobookSpeedInput {
  return {
    audiobookLength: '10',
    playbackSpeed: '1.5',
  };
}

export function createBlankInput(): AudiobookSpeedInput {
  return {
    audiobookLength: '',
    playbackSpeed: '',
  };
}
