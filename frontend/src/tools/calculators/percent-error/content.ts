import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'pe-what', label: 'What is the percent error?' },
  { id: 'pe-formula', label: 'Percent error formula' },
  { id: 'pe-example', label: 'Worked example' },
  { id: 'pe-related', label: 'Related error concepts' },
  { id: 'pe-table', label: 'Examples table' },
  { id: 'pe-faq', label: 'FAQs' },
];

export const PE_FAQS: readonly FAQItem[] = [
  {
    question: 'What is percent error?',
    answer:
      'Percent error measures the relative difference between an observed value and an accepted true value, expressed as a percentage.',
  },
  {
    question: 'How do you calculate percent error?',
    answer:
      '|true − observed| / |true| × 100. Example: |343 − 329| / 343 × 100 ≈ 4.08%.',
  },
  {
    question: 'What is the formula for percent error?',
    answer:
      '% Error = |TV − OV| / |TV| × 100, where TV is the true value and OV is the observed value.',
  },
  {
    question: 'Can percent error be negative?',
    answer:
      'Conventional percent error uses absolute difference and is nonnegative. Signed error (observed − true) can be negative.',
  },
  {
    question: 'What is an acceptable percent error?',
    answer:
      'It depends on the instrument, method, and required precision — labs and industries set their own tolerances.',
  },
  {
    question: 'What is the difference between percent error and percent difference?',
    answer:
      'Percent error compares a measurement to an accepted true value. Percent difference compares two values without designating a reference.',
  },
  {
    question: 'What happens if the true value is zero?',
    answer:
      'The standard formula is undefined because it divides by the true value.',
  },
  {
    question: 'What is the difference between absolute error and relative error?',
    answer:
      'Absolute error is |TV − OV|. Relative error is that difference divided by |TV|; percent error is relative error × 100.',
  },
  {
    question: 'How do you calculate percent error in a laboratory experiment?',
    answer:
      'Record the accepted value, take your measurement, then apply |TV − OV| / |TV| × 100 and report the percent error.',
  },
  {
    question: 'What does a 4% percent error mean?',
    answer:
      'The absolute difference is 4% of the magnitude of the accepted true value.',
  },
];
