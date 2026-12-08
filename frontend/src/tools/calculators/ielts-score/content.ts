import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const IELTS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'ielts-what', label: 'What is IELTS?' },
  { id: 'ielts-scored', label: 'How IELTS is scored' },
  { id: 'ielts-use', label: 'How to use the IELTS score calculator' },
  { id: 'ielts-listening', label: 'IELTS Listening score conversion' },
  { id: 'ielts-reading', label: 'IELTS Reading score conversion' },
  { id: 'ielts-range', label: 'IELTS score range — What is a good IELTS score?' },
  { id: 'ielts-descriptors', label: 'IELTS band descriptors' },
  { id: 'ielts-conversion', label: 'IELTS score conversion' },
  { id: 'ielts-good', label: 'What is a good IELTS score?' },
  { id: 'ielts-faq', label: 'FAQs' },
];

export const IELTS_FAQS: readonly FAQItem[] = [
  {
    question:
      'What is the difference between IELTS Academic and General Training?',
    answer:
      'Academic is typically for higher education and professional registration. General Training is often used for migration and work training. Listening, Writing, and Speaking share formats; Reading texts and raw→band tables differ.',
  },
  {
    question: 'How is the IELTS overall band score calculated?',
    answer:
      'Average Listening, Reading, Writing, and Speaking equally, then apply official rounding: .00–.24 down to a whole band, .25–.74 to .5, .75–.99 up to the next whole band.',
  },
  {
    question: 'What is a good IELTS score?',
    answer:
      'It depends on the university, employer, or immigration pathway. Many undergraduate programs ask for 6.0–6.5; competitive graduate or professional routes may require 7.0+. Always check the institution’s policy.',
  },
  {
    question: 'What IELTS band score is considered fluent?',
    answer:
      'Band descriptors describe language ability, not a single “fluent” cutoff. Band 7–8 users generally handle complex language well; fluency still depends on context and the skill assessed.',
  },
  {
    question: 'How many correct answers are needed for IELTS Band 7?',
    answer:
      'On this calculator’s illustrative tables: Listening about 30–31/40; Academic Reading about 30–32/40; General Training Reading about 34–35/40. Exact cutoffs can vary by test version.',
  },
  {
    question: 'What is IELTS Band 6 equivalent to?',
    answer:
      'Band 6 is described as a Competent User — generally effective English with some inaccuracies and misunderstandings in unfamiliar situations.',
  },
  {
    question: 'Is IELTS 7.5 a good score?',
    answer:
      'Yes for many academic and professional contexts — it sits between Good and Very Good User descriptors. Requirements still vary by organization.',
  },
  {
    question: 'How is IELTS Writing scored?',
    answer:
      'Examiners use Task Achievement/Response, Coherence & Cohesion, Lexical Resource, and Grammatical Range & Accuracy. Task 2 usually carries more weight than Task 1. This tool only estimates from entered bands.',
  },
  {
    question: 'How is IELTS Speaking scored?',
    answer:
      'Four equal criteria: Fluency & Coherence, Lexical Resource, Grammatical Range & Accuracy, and Pronunciation. Official scores come from trained examiners.',
  },
  {
    question: 'Does IELTS round the overall score?',
    answer:
      'Yes. Module bands are reported in whole or half bands; the overall average uses the .25 / .75 rounding rules described above.',
  },
  {
    question:
      'Can I calculate my IELTS score without Writing and Speaking?',
    answer:
      'You can preview Listening/Reading conversions alone, but a complete overall band needs all four modules.',
  },
  {
    question: 'How long is IELTS valid?',
    answer:
      'Many organizations treat scores as valid for about two years, but each university, employer, or immigration authority sets its own acceptance window.',
  },
];
