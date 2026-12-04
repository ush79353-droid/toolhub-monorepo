import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const MMRS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'how-to-find',
    label: 'How to find your ring size using this mm-to-ring-size converter',
  },
  {
    id: 'mm-chart',
    label: 'How to determine the ring size using the mm-to-ring-size chart',
  },
  {
    id: 'related-tools',
    label: 'Other related ring-sizing tools',
  },
  { id: 'faqs', label: 'FAQs' },
];

export const MMRS_FAQS: readonly FAQItem[] = [
  {
    question:
      'How do I convert a millimeter measurement of my finger to a ring size?',
    answer:
      'Measure inside circumference or diameter, enter it in millimeters (or switch units), and read the nearest US, UK, European, and other labels from the Omega chart.',
  },
  {
    question: 'What ring size measures 16 mm in diameter?',
    answer:
      'On the Omega chart, 16 mm is nearest US 5.25 / UK K / EU 50 (approximate—ΔD about 0.1 mm from the 15.9 mm chart row). Use the converter for exact nearest-match labels.',
  },
  {
    question: 'How do I measure my ring size in millimeters?',
    answer:
      'Wrap a flexible strip around the finger for circumference, or measure the inside diameter of a well-fitting ring across the center—record millimeters and enter them here.',
  },
  {
    question: 'What is the difference between ring diameter and circumference?',
    answer:
      'Diameter is the straight inside width; circumference is the distance around the inside. They relate by C = πD.',
  },
  {
    question: 'Are US and UK ring sizes the same?',
    answer:
      'No. US & Canada use numbers; UK & Australia use letters. Both map through the same physical diameter chart here.',
  },
  {
    question: 'How do I convert US ring sizes to UK ring sizes?',
    answer:
      'Choose Convert from → US & Canada, select the US size, then read the UK & Australia label—or enter a measurement and compare both columns.',
  },
  {
    question: 'What should I do if my ring size falls between two sizes?',
    answer:
      'The converter flags approximate nearest matches. Compare neighboring sizes and prefer the fit you want (often slightly larger for wider bands).',
  },
  {
    question: 'Can I measure my ring size using an existing ring?',
    answer:
      'Yes—measure only the inside diameter on a flat surface (not the metal thickness), enter it in mm, and read the equivalents.',
  },
];
