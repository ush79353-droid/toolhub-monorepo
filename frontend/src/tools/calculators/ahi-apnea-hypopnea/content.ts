import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const AHI_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is AHI?' },
  { id: 'scale', label: 'OSA — AHI Scale' },
  { id: 'formula', label: 'How to Calculate AHI' },
  { id: 'how-to', label: 'How to Use' },
  { id: 'faq', label: 'FAQ' },
];

export const AHI_FAQS = [
  {
    question: 'What is the formula for AHI?',
    answer:
      'AHI (events/hour) = (apnea episodes + hypopnea episodes) ÷ sleep time in hours. Sleep time may be entered as hours plus minutes (minutes ÷ 60).',
  },
  {
    question: 'Can this calculator diagnose sleep apnea?',
    answer:
      'No. AHI is a sleep-study metric. Adult bands shown here (&lt;5, 5–&lt;15, 15–&lt;30, ≥30) are educational reference ranges and do not replace polysomnography interpretation or clinical care.',
  },
] as const;
