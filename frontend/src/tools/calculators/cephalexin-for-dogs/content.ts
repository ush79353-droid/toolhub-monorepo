import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CEPHALEXIN_FOR_DOGS_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Dose math' },
  { id: 'faq', label: 'FAQ' },
];

export const CEPHALEXIN_FOR_DOGS_FAQS = [
  {
    question: 'What dose does this use?',
    answer:
      'Omni cites NOAH teaching figures of 15 mg/kg per dose, twice daily (30 mg/kg/day total). Only a veterinarian sets the real dose.',
  },
  {
    question: 'Is 500 mg safe for my dog?',
    answer:
      '500 mg matches about 33 kg at 15 mg/kg. Smaller dogs need a lower strength or liquid — never guess from a human tablet alone.',
  },
] as const;
