import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const RIVET_SIZE_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Rivet Sizing' },
  { id: 'formula', label: 'Diameter and Length' },
  { id: 'faq', label: 'FAQ' },
];

export const RIVET_SIZE_FAQS = [
  {
    question: 'How is minimum shank diameter chosen?',
    answer:
      'D_min = 3 × thickest plate thickness. The calculator then picks the next standard size at or above that minimum from the Omni chart.',
  },
  {
    question: 'What is closing-head allowance?',
    answer:
      'Extra shank length formed into the second head: A = D × c. Button heads use about 1.5–1.8 depending on diameter and boiler vs general use; countersunk uses 0.5.',
  },
] as const;
