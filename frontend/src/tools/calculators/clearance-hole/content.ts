import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CLEARANCE_HOLE_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'What Is a Clearance Hole?' },
  { id: 'formula', label: 'Chart and Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const CLEARANCE_HOLE_FAQS = [
  {
    question: 'What clearance hole for an M3?',
    answer:
      'ASME B18.2.8 recommends 3.4 mm for a normal fit, 3.2 mm close, and 3.6 mm loose.',
  },
  {
    question: 'Does head diameter change the ASME size?',
    answer:
      'No. Chart drill sizes depend on nominal screw size and fit class. Head diameter is used only for the Omni average formula on custom diameters.',
  },
] as const;
