import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CFM_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'What CFM Means' },
  { id: 'formula', label: 'How Required CFM Is Calculated' },
  { id: 'faq', label: 'FAQ' },
];

export const CFM_FAQS = [
  {
    question: 'What ACH should I use?',
    answer:
      'Recommended air changes vary by room type (e.g. living spaces often ~3–6 ACH, bathrooms higher). Follow local codes and HVAC design guidance.',
  },
] as const;
