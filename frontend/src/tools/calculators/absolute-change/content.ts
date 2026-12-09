import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const AC_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'ac-what', label: 'What is an absolute change?' },
  { id: 'ac-how', label: 'How to find the absolute change' },
  { id: 'ac-practice', label: 'Absolute change formula in practice' },
  { id: 'ac-negative', label: 'Can absolute change be negative?' },
  { id: 'ac-faq', label: 'FAQs' },
];

export const AC_FAQS: readonly FAQItem[] = [
  {
    question: 'What is absolute change?',
    answer:
      'Absolute change is the signed difference X = b − a between a final value b and an initial value a.',
  },
  {
    question: 'Can absolute change be negative?',
    answer:
      'Yes. When b < a, X is negative and the value decreased. The name does not force a non-negative result.',
  },
  {
    question: 'How is absolute change different from absolute difference?',
    answer:
      'Absolute change is signed (b − a). Absolute difference is the magnitude |b − a|, which is never negative.',
  },
  {
    question: 'How is absolute change different from percentage change?',
    answer:
      'Absolute change is in the same units as the inputs. Percentage change scales that difference by the starting value.',
  },
  {
    question: 'What does X = 0 mean?',
    answer: 'The final value equals the initial value — there was no change.',
  },
];
