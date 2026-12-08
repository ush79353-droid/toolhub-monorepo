import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const STAIR_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'stair-terms', label: 'Stair Terminology and Common Building Codes' },
  { id: 'stair-fractions', label: 'Fraction to Decimal Conversion' },
  { id: 'stair-faq', label: 'FAQs' },
];

export const STAIR_FAQS: readonly FAQItem[] = [
  {
    question: 'How many treads vs risers?',
    answer:
      'With N risers, there are typically N−1 treads on the flight—the upper landing is the final walking surface.',
  },
  {
    question: 'How is stringer length calculated?',
    answer:
      'Stringer length = √(total rise² + total run²), the hypotenuse of the overall stair triangle.',
  },
  {
    question: 'How is stair angle calculated?',
    answer: 'Angle = arctan(total rise ÷ total run), shown in degrees.',
  },
  {
    question: 'Is the headroom opening code-compliant?',
    answer:
      'No. It is a geometric estimate that needs headroom and floor thickness. Verify local codes and consult a professional.',
  },
  {
    question: 'What does Basic mode use for riser count?',
    answer:
      'It rounds total rise to an ~178 mm (7″) comfortable target rise, then computes actual rise = total ÷ N.',
  },
];
