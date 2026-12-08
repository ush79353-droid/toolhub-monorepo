import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import {
  captureIntervalSeconds,
  memoryBytes,
  photoCount,
} from './calculation';
import { BYTES_PER_MB } from './types';

export const TL_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'tl-how', label: 'How to use time-lapse photography' },
  { id: 'tl-what', label: 'What can our time-lapse calculator do?' },
  { id: 'tl-faq', label: 'FAQs' },
];

const clipS = 30;
const fps = 24;
const recordingS = 1800;
const photos = photoCount(clipS, fps);
const interval = captureIntervalSeconds(recordingS, photos);
const memBytes = memoryBytes(photos, 5 * BYTES_PER_MB);

export const EXAMPLES = {
  clipS,
  fps,
  recordingS,
  photos,
  interval,
  memoryMb: memBytes / BYTES_PER_MB,
  memoryGb: memBytes / (BYTES_PER_MB * 1024),
};

export const TL_FAQS: readonly FAQItem[] = [
  {
    question: 'How many photos do I need for a time-lapse?',
    answer: `Photos = ⌈clip length in seconds × FPS⌉. A ${clipS} s clip at ${fps} fps needs ${photos} photographs.`,
  },
  {
    question: 'How is capture interval calculated?',
    answer: `Interval = recording time ÷ number of photos. With ${recordingS} s of recording and ${photos} photos, the interval is ${interval} seconds.`,
  },
  {
    question: 'How much memory will my time-lapse use?',
    answer: `Memory = photo count × image size (binary KB/MB/GB). ${photos} photos at 5 MB each ≈ ${EXAMPLES.memoryGb.toFixed(2)} GB.`,
  },
  {
    question: 'Which FPS should I use?',
    answer:
      'Cinema often uses 24 fps; PAL video 25; many web clips use 30. Higher FPS needs more photos for the same clip length.',
  },
  {
    question: 'Does a shorter interval make the video look faster?',
    answer:
      'No — playback speed is set by FPS and photo count. A shorter interval packs more real-world time into the same photo count only if recording time also changes. Fix clip length and FPS first, then set recording time to get the interval you want.',
  },
];
