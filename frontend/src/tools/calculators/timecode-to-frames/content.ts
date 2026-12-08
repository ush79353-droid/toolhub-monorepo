import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import { ndfToFrames } from './calculation';

export const TF_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'tf-timecode', label: 'What is a timecode?' },
  { id: 'tf-fps', label: 'What is a frame rate?' },
  { id: 'tf-convert', label: 'How to convert from timecode to frames?' },
  { id: 'tf-affect', label: 'How frame rate affects the result' },
  { id: 'tf-numbering', label: 'Frame numbering explained' },
  { id: 'tf-df', label: 'Drop-frame and non-drop-frame timecode' },
  { id: 'tf-faq', label: 'FAQs' },
];

export const EXAMPLES = {
  demo: ndfToFrames(0, 0, 35, 13, 24),
  at24: ndfToFrames(0, 0, 35, 13, 24),
  at25: ndfToFrames(0, 0, 35, 13, 25),
  at30: ndfToFrames(0, 0, 35, 13, 30),
  at60: ndfToFrames(0, 0, 35, 13, 60),
  faqLong: ndfToFrames(1, 31, 50, 18, 24),
  hour24: 3600 * 24,
  hour25: 3600 * 25,
  hour30: 3600 * 30,
  hour60: 3600 * 60,
};

export const FPS_TABLE: readonly { rate: string; use: string }[] = [
  { rate: '12 fps', use: 'Animation' },
  { rate: '15 fps', use: 'Low-frame-rate video' },
  { rate: '23.976 fps', use: 'Film and digital video' },
  { rate: '24 fps', use: 'Cinema' },
  { rate: '25 fps', use: 'PAL video' },
  { rate: '29.97 fps', use: 'NTSC video' },
  { rate: '30 fps', use: 'Standard digital video' },
  { rate: '50 fps', use: 'High-frame-rate video' },
  { rate: '59.94 fps', use: 'Broadcast and digital video' },
  { rate: '60 fps', use: 'Smooth-motion video' },
  { rate: '120 fps', use: 'Slow-motion recording' },
  { rate: '240 fps', use: 'High-speed slow motion' },
];

export const TF_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I convert timecode to the frame number?',
    answer:
      'Use F = ((H×3600)+(M×60)+S)×FPS + FF for non-drop-frame integer rates. Enter hours, minutes, seconds, and frames with the project fps.',
  },
  {
    question: 'How do I express a timecode?',
    answer:
      'Write HH:MM:SS:FF — hours, minutes, seconds, and the frame count within that second (0 through FPS−1).',
  },
  {
    question: 'What is the frame number corresponding to timecode 01:31:50:18?',
    answer: `At 24 fps (NDF): F = ((1×3600)+(31×60)+50)×24 + 18 = ${EXAMPLES.faqLong} frames (zero-based index ${EXAMPLES.faqLong}).`,
  },
  {
    question: 'How many frames are in an hour?',
    answer: `Frames = 3600 × FPS. Examples: 24 → ${EXAMPLES.hour24}; 25 → ${EXAMPLES.hour25}; 30 → ${EXAMPLES.hour30}; 60 → ${EXAMPLES.hour60}.`,
  },
  {
    question: 'How many frames are in one second?',
    answer:
      'Exactly the frame rate: at 24 fps there are 24 frames per second; at 60 fps there are 60.',
  },
  {
    question: 'What is the difference between 24 fps and 30 fps?',
    answer:
      '30 fps stores more images per second (smoother motion, larger files). The same HH:MM:SS:FF label counts more total frames at 30 than at 24.',
  },
  {
    question: 'Can I use fractional frame rates?',
    answer:
      'Yes. 23.976 = 24000/1001 and 29.97 = 30000/1001 are stored exactly. NDF labels still use nominal 24/30; duration uses the exact rate.',
  },
  {
    question: 'What is drop-frame timecode?',
    answer:
      'DF skips certain frame labels on 29.97/59.94 so timecode clock time tracks wall clock. It does not delete recorded video frames.',
  },
  {
    question: 'What does HH:MM:SS:FF mean?',
    answer:
      'Hours : Minutes : Seconds : Frames — a unique position in the timeline at the chosen frame rate.',
  },
  {
    question: 'Does changing frame rate change the total frame count?',
    answer:
      'Yes for the same HH:MM:SS:FF string under NDF, because each second contributes FPS frames before adding FF.',
  },
];
