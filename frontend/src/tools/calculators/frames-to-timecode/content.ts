import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import {
  durationSeconds,
  formatTimecode,
  framesToNdfComponents,
} from './calculation';

export const TC_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'tc-frame', label: 'What is a video frame?' },
  { id: 'tc-timecode', label: 'What is a timecode?' },
  { id: 'tc-convert', label: 'How to convert frames to timecode' },
  { id: 'tc-df', label: 'Drop-frame vs non-drop-frame' },
  { id: 'tc-rate', label: 'How frame rate affects timecode' },
  { id: 'tc-how-use', label: 'How to use this calculator' },
  { id: 'tc-faq', label: 'FAQs' },
];

const rates = [24, 25, 30, 60] as const;
export const FRAME_COMPARE = rates.map((fps) => {
  const tc = framesToNdfComponents(1000, fps);
  return {
    fps,
    duration: Number(durationSeconds(1000, fps).toPrecision(6)),
    timecode: formatTimecode(tc.hours, tc.minutes, tc.seconds, tc.frames),
  };
});

export const EXAMPLES = {
  tc24: formatTimecode(0, 0, 41, 16),
  tc60_25015: (() => {
    const tc = framesToNdfComponents(25015, 60);
    return formatTimecode(tc.hours, tc.minutes, tc.seconds, tc.frames);
  })(),
};

export const TC_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I find the timecode from the frame number?',
    answer:
      'Divide by the nominal counting rate for HH:MM:SS, then take N mod nominal for FF. Use exact rational fps for wall-clock duration. Apply DF label rules when required.',
  },
  {
    question: 'Why do we use 24 frames per second?',
    answer:
      '24 fps became the cinema sound-era standard and remains the common narrative motion cadence; many digital workflows still deliver at 24 or 23.976.',
  },
  {
    question: 'What is the timecode of frame number 25015 in a 60 fps video?',
    answer: `At 60 fps NDF, frame 25015 → ${EXAMPLES.tc60_25015} (elapsed ≈ 416.9167 s).`,
  },
  {
    question: 'What is the timecode of a frame?',
    answer:
      'A label HH:MM:SS:FF locating that frame in a stream under a chosen rate and DF/NDF convention.',
  },
  {
    question: 'What is the difference between drop-frame and non-drop-frame timecode?',
    answer:
      'NDF counts every label. DF skips certain labels (not pixels) on 29.97/59.94 so timecode stays closer to wall clock.',
  },
  {
    question: 'How do I convert 1000 frames to seconds?',
    answer: 'Seconds = 1000 / frameRate (use 30000/1001 for 29.97, not 30).',
  },
  {
    question: 'What is 29.97 fps timecode?',
    answer:
      'Exactly 30000/1001 fps. DF mode uses a nominal 30 fps label clock with periodic skipped labels for clock alignment.',
  },
  {
    question: 'How many frames are in one minute?',
    answer:
      'Integer rates: fps×60. Fractional rates: fps×60 using the exact rational. DF minutes (except every 10th) have fewer labels (1798 at 29.97 DF) than a wall-clock minute of frames.',
  },
  {
    question: 'Can I convert timecode back into frames?',
    answer:
      'Yes — use Timecode → Frames mode. Invalid DF labels (e.g. 00:01:00:00) are rejected.',
  },
  {
    question: 'Does drop-frame remove video frames?',
    answer:
      'No. Only timecode numbers are skipped. The video still contains continuous frames.',
  },
];
