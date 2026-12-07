import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CEPHALEXIN_FOR_CATS_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Dose math' },
  { id: 'faq', label: 'FAQ' },
];

export const CEPHALEXIN_FOR_CATS_FAQS = [
  {
    question: 'What dose base should I use?',
    answer:
      'Omni cites a common single-dose teaching range of about 15–35 mg/kg (MSD Manual). The default here is 15 mg/kg. Only a veterinarian chooses the real dose.',
  },
  {
    question: 'Why is daily dosage twice the single dose?',
    answer:
      'The reference calculator assumes two administrations per day for the daily total. Your vet may prescribe a different interval (e.g. every 8–12 hours).',
  },
  {
    question: 'Can I use human cephalexin tablets?',
    answer:
      'Only if a veterinarian directs it. Strengths like 250 mg or 500 mg are often too large for typical cats unless liquid or scored forms allow accurate dosing.',
  },
] as const;
