import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import {
  feetToMeters,
  formatRuntime,
  framesFromLengthFt,
  framesPerMeter,
  lengthFtFromFrames,
  runtimeFromLengthFt,
} from './calculation';
import { FILM_FORMATS } from './types';

export const FILM_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'film-length-runtime',
    label: 'How are film length and run-time related?',
  },
  { id: 'film-meters', label: 'Film calculations in meters' },
  {
    id: 'film-formats',
    label: 'Film formats, frames per foot and frame rate',
  },
  { id: 'film-fps', label: 'Standard film frame rates' },
  { id: 'film-how-use', label: 'How to use this film calculator?' },
  { id: 'film-roll-example', label: 'Film roll capacity example' },
  { id: 'film-faq', label: 'FAQs' },
];

export const FORMAT_TABLE = FILM_FORMATS.map((f) => ({
  label: f.label,
  fpf: Number(f.framesPerFoot.toPrecision(6)),
  fpm: Number(framesPerMeter(f.framesPerFoot).toPrecision(6)),
  typicalUse: f.typicalUse,
}));

const t1000 = runtimeFromLengthFt(1000, 24, 16);
const t400 = runtimeFromLengthFt(400, 24, 16);

export const EXAMPLES = {
  frames1000: framesFromLengthFt(1000, 16),
  runtime1000: formatRuntime(t1000),
  runtime1000Sec: Number(t1000.toPrecision(6)),
  frames400: framesFromLengthFt(400, 16),
  runtime400: formatRuntime(t400),
  hourFrames: 3600 * 24,
  hourFeet: lengthFtFromFrames(3600 * 24, 16),
  meters1000: feetToMeters(1000),
};

export const FILM_FAQS: readonly FAQItem[] = [
  {
    question: 'How long does a 1000 ft roll of 35mm film last?',
    answer:
      'It depends on perforation and FPS. For 35mm 4-perf (16 frames/ft) at 24 fps: 16,000 frames → ≈ 666.67 s ≈ 11 min 6.7 s.',
  },
  {
    question: 'How many feet of film are needed for one hour?',
    answer:
      'Feet = (FPS × 3600) / FPF. At 35mm 4-perf / 24 fps that is 86,400 frames → 5,400 ft (before waste and tests).',
  },
  {
    question: 'How many frames are in one foot of 35mm film?',
    answer:
      '4-perf ≈ 16 frames/ft, 3-perf ≈ 21.33 frames/ft (64/3), 2-perf ≈ 32 frames/ft. Confirm your camera’s transport.',
  },
  {
    question: 'How much runtime does a 400 ft roll provide?',
    answer:
      'At 35mm 4-perf / 24 fps: 6,400 frames → ≈ 266.67 s ≈ 4 min 26.7 s.',
  },
  {
    question: 'What is the difference between 16mm and 35mm film?',
    answer:
      'Gauge (width), image area, and frames per foot differ — 16mm uses 40 frames/ft; 35mm 4-perf uses 16 frames/ft, so 35mm burns more feet for the same frame count.',
  },
  {
    question: 'Does a higher frame rate use more film?',
    answer:
      'Yes. Length ∝ FPS for a fixed runtime and format, because more frames are exposed per second.',
  },
  {
    question: 'How do I convert film feet into meters?',
    answer: 'Multiply by 0.3048 (1 ft = 0.3048 m). Frames/m ≈ frames/ft ÷ 0.3048.',
  },
  {
    question: 'How many 1000 ft rolls are required for a feature film?',
    answer:
      'Sum shooting runtime (or length), convert with FPF and FPS, then ⌈L_ft / 1000⌉. Add allowances for tests, loads, and retakes — purchased rolls exceed consumed footage.',
  },
  {
    question: 'What is 3-perf film?',
    answer:
      'A 35mm transport that advances three perforations per frame instead of four, raising frames/ft (~21.33) and reducing stock use for similar frame counts.',
  },
  {
    question: 'What is the standard cinema frame rate?',
    answer:
      '24 fps is the classic cinema standard; 23.976, 25, and 30/29.97 appear in broadcast and digital workflows.',
  },
  {
    question: 'Can I calculate film length from the number of frames?',
    answer: 'Yes: L_ft = F / FPF (and L_m = L_ft × 0.3048).',
  },
];
