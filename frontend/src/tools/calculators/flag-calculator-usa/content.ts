import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const FLAG_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'flag-history', label: 'History of the American flag' },
  { id: 'flag-measurements', label: 'Measurements of the American flag' },
  { id: 'flag-ratio', label: 'American flag dimensions ratio' },
  { id: 'flag-sizes', label: 'Standard American flag sizes' },
  { id: 'flag-july4', label: 'Flags and the 4th of July' },
  { id: 'flag-faq', label: 'FAQs' },
];

export const FLAG_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the aspect ratio of the American flag?',
    answer:
      'The official proportion associated with Executive Order 10834 is a hoist-to-fly (height-to-length) ratio of 10:19. That means fly length L = hoist height W × 19/10.',
  },
  {
    question: 'When was the current American flag adopted?',
    answer:
      'The current fifty-star design became official on July 4, 1960, after Hawaii’s admission as the 50th state. The thirteen stripes commemorate the original colonies.',
  },
  {
    question: 'How many stars and stripes does the American flag have?',
    answer:
      'The flag has fifty white stars (one for each state) on a blue union, and thirteen alternating horizontal stripes—seven red and six white.',
  },
  {
    question: 'What size are the stars and stripes on the American flag?',
    answer:
      'Each stripe has height H = W/13. The union (canton) height is C = 7W/13 and length D = 2L/5. Star diameter and spacing follow EO coefficients relative to hoist (for example diameter K ≈ 0.0616 × W).',
  },
  {
    question: 'What are the standard American flag dimensions?',
    answer:
      'Common commercial sizes (such as 3×5 ft or 4×6 ft) are practical products; they should stay near the 10:19 proportion. Exact manufacturing drawings follow EO 10834 factors. This calculator scales any hoist or fly while keeping those relationships.',
  },
];
