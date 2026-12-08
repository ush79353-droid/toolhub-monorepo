import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const GRADUATION_YEAR_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'gy-how-use', label: 'How to use our graduation year calculator' },
  {
    id: 'gy-us-system',
    label: 'How to calculate graduation year in the US education system',
  },
  { id: 'gy-hs-years', label: 'How many years is high school?' },
  {
    id: 'gy-levels',
    label: 'Understanding high school years and grade levels',
  },
  {
    id: 'gy-au',
    label: 'Australian grades to US: How do they compare?',
  },
  { id: 'gy-faq', label: 'FAQs' },
];

export const GRADUATION_YEAR_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate graduation year?',
    answer:
      'Take the calendar year the school year begins and add (13 − grade index), where Kindergarten = 0 and 12th grade = 12. Example: Kindergarten in 2026 → 2026 + 13 = 2039.',
  },
  {
    question: 'What year did John Roberts graduate high school?',
    answer:
      'Chief Justice John G. Roberts Jr. graduated from La Lumiere School (La Porte, Indiana) in 1973, first in his class — independent of this K–12 estimator.',
  },
  {
    question: 'How long is the average high school year?',
    answer:
      'A US academic year typically runs about nine months (fall through spring). Traditional high school spans four grades (9–12), so about four academic years.',
  },
  {
    question: 'How old is a 6th grader in the US?',
    answer:
      'Many 6th graders are about 11–12 years old, but exact age varies with birthday cutoffs, early/late entry, and local policies.',
  },
  {
    question: 'What year will I graduate if I start Kindergarten in 2026?',
    answer: 'On the standard pathway, the estimated high school graduation year is 2039 (Class of 2039).',
  },
  {
    question: 'What year will I graduate if I start 9th Grade in 2026?',
    answer: 'Estimated graduation year is 2030 (Class of 2030).',
  },
  {
    question: 'What year will I graduate if I start 12th Grade in 2026?',
    answer: 'Estimated graduation year is 2027 (Class of 2027).',
  },
  {
    question: 'Can my graduation year change?',
    answer:
      'Yes. Grade repetition, acceleration, transfers, credit requirements, and school-specific policies can move the actual graduation year.',
  },
  {
    question: 'Does this calculator work for other countries?',
    answer:
      'Defaults follow US K–12 structure. Other systems (different entry ages, year numbering, or leaving certificates) need their own mapping.',
  },
];
