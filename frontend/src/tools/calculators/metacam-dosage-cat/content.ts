import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CAT_METACAM_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formulas' },
  { id: 'faq', label: 'FAQ' },
];

export const CAT_METACAM_FAQS = [
  {
    question: 'What doses does this use?',
    answer:
      'Omni first-day rates are ~0.2 mg/kg (post-op/acute) or 0.1 mg/kg (chronic), then 0.05 mg/kg oral maintenance. Volume assumes 2 mg/mL injectable.',
  },
  {
    question: 'Is this a prescription?',
    answer:
      'No. Educational estimate only. Metacam for cats requires veterinary direction.',
  },
] as const;
