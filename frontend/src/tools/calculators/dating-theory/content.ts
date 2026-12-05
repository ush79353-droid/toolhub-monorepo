import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'dt-stopping', label: 'What is the optimal stopping problem?' },
  { id: 'dt-calc', label: 'Dating theory calculator' },
  { id: 'dt-soon', label: 'People stop searching too soon' },
  {
    id: 'dt-risks',
    label: 'Love is a numbers game — the risks of optimal strategy',
  },
  { id: 'dt-faq', label: 'FAQs' },
];

export const DT_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the optimal stop theory of dating?',
    answer:
      'It maps the classic secretary / optimal-stopping problem onto a sequence of potential partners: explore without committing for a while, then take the first later candidate who beats everyone seen so far. The math maximizes the chance of picking the single overall-best in a random ranking—not relationship success.',
  },
  {
    question: 'What is the 37% rule in dating?',
    answer:
      'As the pool size grows large, the optimal exploration share approaches 1/e ≈ 36.8%. For finite n, this calculator uses r = floor(n/e) and the exact probability sum, which can differ from 37%.',
  },
  {
    question:
      'What is the optimal percentage of first dates to reject to assess the dating pool?',
    answer:
      'Under the classic model, about 36.8% of the pool is used for exploration when n is large. That is a theoretical threshold for a stylized ranking game—not a scientifically established dating prescription.',
  },
];
