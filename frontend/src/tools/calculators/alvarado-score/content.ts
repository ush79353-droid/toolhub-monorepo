import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ALVARADO_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'Alvarado Score Calculator' },
  { id: 'what', label: 'What is the Alvarado score?' },
  { id: 'mantrels', label: 'MANTRELS components' },
  { id: 'alvarado-faq', label: 'Frequently Asked Questions' },
];

export const ALVARADO_FAQS: readonly FAQItem[] = [
  {
    question: 'What does the Alvarado score measure?',
    answer:
      'It sums eight clinical and laboratory findings (MANTRELS) into a 0–10 score originally used to estimate the likelihood of acute appendicitis.',
  },
  {
    question: 'Do unanswered temperature or WBC choices count as normal?',
    answer:
      'No. You must choose either the elevated/leukocytosis option or the documented normal option. Leaving a radio group blank is not the same as selecting normal.',
  },
  {
    question: 'Are answers stored?',
    answer: 'No. Share uses the public page URL only.',
  },
];
