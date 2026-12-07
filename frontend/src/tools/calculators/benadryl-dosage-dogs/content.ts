import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BENADRYL_DOGS_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Dose math' },
  { id: 'faq', label: 'FAQ' },
];

export const BENADRYL_DOGS_FAQS = [
  {
    question: 'What dose rate is used?',
    answer:
      'A common US veterinary teaching estimate is 2.2 mg/kg (about 1 mg/lb) of diphenhydramine, typically every 8–12 hours if a veterinarian approves.',
  },
  {
    question: 'Can I give human Benadryl?',
    answer:
      'Only products with diphenhydramine alone — never xylitol, decongestants, or multi-symptom cold mixes. Ask a vet first.',
  },
] as const;
