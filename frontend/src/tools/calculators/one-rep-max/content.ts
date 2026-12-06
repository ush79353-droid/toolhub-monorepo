import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ONE_RM_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is One-Rep Max?' },
  { id: 'epley', label: 'Epley Formula' },
  { id: 'nsca', label: 'NSCA Coefficients' },
  { id: 'faq', label: 'FAQ' },
];

export const ONE_RM_FAQS = [
  {
    question: 'Which formula should I use?',
    answer:
      'Use Not specified for a general Epley estimate. Choose squat, bench press, or deadlift to apply NSCA lift-specific coefficients for 1–10 repetitions.',
  },
  {
    question: 'Is this safe to use for a true max attempt?',
    answer:
      'No. This tool estimates 1RM for programming. Do not treat the number as a cue to attempt a maximal lift without preparation, spotting, and coaching.',
  },
] as const;
