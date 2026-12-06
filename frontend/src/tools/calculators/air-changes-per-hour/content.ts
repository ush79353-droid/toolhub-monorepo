import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ACH_TOC: readonly TableOfContentsItem[] = [
  { id: 'what-is-ach', label: 'What Is ACH?' },
  { id: 'formula', label: 'Formula' },
  { id: 'how-to', label: 'How To Use' },
  { id: 'faq', label: 'FAQ' },
];

export const ACH_FAQS = [
  {
    question: 'What does ACH mean?',
    answer:
      'Air changes per hour — how many times the air volume in a room is theoretically replaced in one hour at the stated airflow.',
  },
  {
    question: 'How do I convert CFM to ACH?',
    answer:
      'ACH = (CFM × 60) ÷ (floor area in ft² × ceiling height in ft), when area and height use matching imperial units.',
  },
] as const;
