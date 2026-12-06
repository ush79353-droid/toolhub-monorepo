import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const THR_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is Target Heart Rate?' },
  { id: 'karvonen', label: 'Karvonen Formula' },
  { id: 'zones', label: 'Intensity Zones' },
  { id: 'limits', label: 'Limits' },
  { id: 'faq', label: 'FAQ' },
];

export const THR_FAQS = [
  {
    question: 'Is 220 − age accurate for everyone?',
    answer:
      'No. It is a common teaching estimate with wide individual scatter. Fitness, genetics, and medications change max HR. Use clinical judgment for training plans.',
  },
  {
    question: 'Does a target heart rate clear me for exercise?',
    answer:
      'No. This tool does not provide medical clearance. People with cardiovascular disease, symptoms, or medications that affect heart rate should ask a clinician before intense exercise.',
  },
] as const;
