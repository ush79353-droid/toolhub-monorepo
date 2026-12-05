import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PALLET_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'pal-types', label: 'Types of pallets' },
  { id: 'pal-sizes', label: 'What are the standard pallet sizes?' },
  { id: 'pal-how-many', label: 'How many packages fit on a pallet?' },
  { id: 'pal-stack', label: 'How to stack packages on a pallet?' },
  { id: 'pal-max', label: 'Finding the maximum number of packages' },
  { id: 'pal-weight', label: 'How much weight can a pallet hold?' },
  { id: 'pal-use', label: 'How to use the pallet calculator' },
  { id: 'pal-faq', label: 'FAQs' },
];

export const PALLET_FAQS: readonly FAQItem[] = [
  {
    question: "How do I calculate a pallet's volume?",
    answer:
      'Pallet usable volume ≈ Length × Width × Maximum load height (after converting to consistent units).',
  },
  {
    question: 'How many bricks fit on a pallet?',
    answer:
      'It depends on brick size, pallet footprint, max stack height, orientation, and weight limits. There is no single universal count—enter your brick dimensions here.',
  },
  {
    question: 'How many packages fit on a standard pallet?',
    answer:
      'For a 1200×1000 mm pallet with 150×200×200 mm packages and 1000 mm load height, a common grid yields 40 per layer × 5 layers = 200. Other sizes differ.',
  },
  {
    question: 'Can packages be rotated?',
    answer:
      'Yes. The calculator evaluates axis-aligned orientations (which face is up and in-plane rotation) and may use a leftover-strip / greedy-layer heuristic.',
  },
  {
    question: 'What is the maximum pallet height?',
    answer:
      'Enter your operational or carrier max load height. This tool does not invent a universal legal stack height.',
  },
  {
    question: 'How do I calculate packages per layer?',
    answer:
      'FLOOR(pallet length ÷ footprint length) × FLOOR(pallet width ÷ footprint width) for a chosen orientation.',
  },
  {
    question: 'Does pallet weight affect capacity?',
    answer:
      'Only when you enable weight mode and enter tare, max load, and package weight. Then final count = min(geometric, weight-limited).',
  },
  {
    question: 'Can I use custom pallet dimensions?',
    answer:
      'Yes—select Custom dimensions and enter length and width in your preferred units.',
  },
];
