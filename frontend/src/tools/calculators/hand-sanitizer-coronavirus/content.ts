import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const HAND_SANITIZER_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'Why hand sanitizers?' },
  { id: 'how-much', label: 'How much hand sanitizer do I need?' },
  { id: 'when', label: 'When should I use it?' },
  { id: 'how-to-use', label: 'How should we use it?' },
  { id: 'diy', label: 'DIY hand sanitizer' },
  { id: 'hand-sanitizer-faq', label: 'Frequently Asked Questions' },
];

export const HAND_SANITIZER_FAQS: readonly FAQItem[] = [
  {
    question: 'How are uses per day estimated?',
    answer:
      'Outdoor base (2 at home, 5 few times/week, 10 daily) × usage factor (0.75 / 1 / 1.75). Each use plans 3 mL.',
  },
  {
    question: 'Is this medical advice?',
    answer:
      'No. It is inventory planning from COVID-era hygiene guidance. Prefer soap and water when appropriate.',
  },
];
