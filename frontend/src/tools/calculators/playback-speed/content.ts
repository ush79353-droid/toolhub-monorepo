import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import { durationAtSpeedMinutes } from './calculation';

export const PBS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'what-for',
    label: 'What the video speed calculator is for',
  },
  {
    id: 'how-to-use',
    label: 'How to use the playback speed calculator',
  },
  {
    id: 'formula',
    label: 'The formula for playback speed',
  },
  {
    id: 'comparison-table',
    label: 'Playback duration at different speeds',
  },
  {
    id: 'comprehension',
    label: 'Understanding content at faster speeds',
  },
  { id: 'playback-speed-faq', label: 'FAQs' },
];

/** Original durations (minutes) for the comparison table. */
export const COMPARISON_ORIGINALS_MIN = [
  15, 30, 45, 60, 75, 90, 105, 120,
] as const;

export const COMPARISON_SPEEDS = [0.75, 1, 1.25, 1.5, 2] as const;

export function buildComparisonRows(): readonly {
  originalLabel: string;
  cells: readonly string[];
}[] {
  return COMPARISON_ORIGINALS_MIN.map((mins) => {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    const originalLabel =
      h === 0
        ? `${m} minutes`
        : m === 0
          ? `${h} hour${h === 1 ? '' : 's'}`
          : `${h} hour${h === 1 ? '' : 's'} ${m} minutes`;
    return {
      originalLabel,
      cells: COMPARISON_SPEEDS.map((s) => durationAtSpeedMinutes(mins, s)),
    };
  });
}

export const PBS_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I change the playback speed on YouTube?',
    answer:
      'Open a YouTube video, open Settings (gear icon), choose Playback speed, then pick a speed such as 1.25×, 1.5×, or 2×. The exact menu labels can vary by device and app version.',
  },
  {
    question: 'How much time do you save at 1.25× speed?',
    answer:
      'New duration = original ÷ 1.25. A 1-hour video takes 48 minutes at 1.25×, so you save 12 minutes.',
  },
  {
    question: 'How much is 59 minutes at 1.5× speed?',
    answer:
      '59 ÷ 1.5 ≈ 39.333 minutes, which rounds to 39 minutes 20 seconds of listening time.',
  },
  {
    question: 'How much is 40 minutes at 1.5× speed?',
    answer:
      '40 ÷ 1.5 ≈ 26.667 minutes, which is 26 minutes 40 seconds.',
  },
  {
    question: 'How long is a 2-hour video at 2× speed?',
    answer: '120 ÷ 2 = 60 minutes, or 1 hour.',
  },
  {
    question: 'How do I calculate 1 hour at 1.5× speed?',
    answer: '60 ÷ 1.5 = 40 minutes.',
  },
  {
    question: 'What happens when playback speed is below 1×?',
    answer:
      'Slower playback increases the time needed to finish the media. Example: 60 minutes at 0.5× takes 120 minutes—an additional hour versus 1×.',
  },
  {
    question: 'Does playback speed change the original video duration?',
    answer:
      'No. Playback speed changes how long it takes you to finish the file; the stored media length stays the same. This calculator estimates listening/viewing time only.',
  },
];
